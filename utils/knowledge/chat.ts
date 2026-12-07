/**
 * One chatbot turn: route the conversation, assemble the prompt from the
 * knowledge base, call Claude. Shared by app/api/chat/route.ts and by the test
 * runner (scripts/knowledge/run-tests.ts), so the tests exercise exactly what
 * production does — minus the HTTP layer and the quota.
 *
 * Server-only: it reads ANTHROPIC_API_KEY and is imported only by the API
 * route and Node scripts, never by a client component.
 */
import Anthropic from "@anthropic-ai/sdk";
import { routeConversation, getUniversityById, type ChatTurn, type Route } from "./router";
import { buildContext, globalIndex, type ContextStats } from "./context";
import { systemPrompt, type ChatMode, type ChatFormat } from "./prompts";

// Claude Haiku 5.5 since December 2026 (Sonnet 4.6 before): at list price a
// token costs about a thirtieth, and replies come back faster.
export const CHAT_MODEL = "claude-haiku-5-5";
// How much the model reasons before it answers. "medium" is this model's own
// default, written out so that a change of level is a visible decision: pick
// another one only after scripts/knowledge/run-tests.ts has compared them.
const CHAT_EFFORT = "medium";
// Was 1024 on Sonnet 4.6, which did not reason before answering. On Haiku 5.5
// the reasoning counts against this cap and the same text is about 30% more
// tokens. Measured on the 93 test cases (7 Dec 2026): 2,229 output tokens on
// average, 3,732 at the 95th percentile, and with a cap of 4096 one reply was
// cut off in the middle of a word. Only the tokens actually written are billed.
const MAX_TOKENS = 16000;
// Sent when the model's safety checks decline a request (HTTP 200 with
// stop_reason "refusal" and no text). Without it the student would be told to
// "try again in a few minutes", which would never work.
const REFUSAL_REPLY =
  "I can't help with that request. I can answer questions about studying abroad in Europe: universities, costs, housing, applications and paperwork.";
const MAX_CHARS_PER_MESSAGE = 4000;

let client: Anthropic | null = null;
const getClient = () => (client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }));

export type ChatRequest = {
  messages: ChatTurn[];
  mode?: ChatMode;
  format?: ChatFormat;
  /** Apply mode: the university the student is applying to (validated against the catalogue). */
  universityId?: string;
};

export type ChatResult = {
  text: string;
  route: Route;
  stats: ContextStats;
  usage: { input: number; cacheRead: number; cacheWrite: number; output: number };
  latencyMs: number;
};

/** Keeps only well-formed user/assistant text turns, starting from the first user turn. */
export function sanitizeMessages(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  const turns = raw
    .filter((m): m is ChatTurn => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() !== "")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS_PER_MESSAGE) }));
  const first = turns.findIndex((m) => m.role === "user");
  return first >= 0 ? turns.slice(first) : [];
}

/**
 * The page shows a reply as raw text, so a bold marker would appear as two
 * asterisks around the words. The prompt forbids them, but Haiku 5.5 still
 * wrote them in 9 of 93 test replies (7 Dec 2026): they are removed here, the
 * words stay.
 */
export function stripBold(text: string): string {
  return text.replace(/\*\*([^*\n]+)\*\*/g, "$1");
}

export function assembleSystem(req: ChatRequest): { system: Anthropic.TextBlockParam[]; route: Route; stats: ContextStats } {
  const mode: ChatMode = req.mode === "apply" && req.universityId && getUniversityById(req.universityId) ? "apply" : "general";
  const pinned = mode === "apply" ? req.universityId : undefined;
  const route = routeConversation(req.messages, pinned);
  const { text, stats } = buildContext(route);

  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const system: Anthropic.TextBlockParam[] = [
    { type: "text", text: systemPrompt(mode, req.format === "plain" ? "plain" : "rich") },
    // Breakpoint 1: role + rules + country index are identical on every request.
    { type: "text", text: `<knowledge_base>\n${globalIndex()}\n</knowledge_base>`, cache_control: { type: "ephemeral" } },
  ];
  if (text) {
    // Breakpoint 2: the records for this conversation's countries/cities; stable
    // across the turns of one conversation, so later turns read it from cache.
    system.push({ type: "text", text: `<knowledge_base>\n${text}\n</knowledge_base>`, cache_control: { type: "ephemeral" } });
  } else {
    system.push({ type: "text", text: "No specific country, city or university was detected yet: use the country index, and ask where the student wants to go if it matters." });
  }
  system.push({ type: "text", text: `Today's date: ${today}.` });
  return { system, route, stats };
}

export async function answer(req: ChatRequest): Promise<ChatResult> {
  const started = Date.now();
  const { system, route, stats } = assembleSystem(req);
  const response = await getClient().messages.create({
    model: CHAT_MODEL,
    max_tokens: MAX_TOKENS,
    output_config: { effort: CHAT_EFFORT },
    system,
    messages: req.messages,
  });
  // The reply can start with reasoning blocks: only the text ones are the answer.
  const written = stripBold(response.content.filter((b): b is Anthropic.TextBlock => b.type === "text").map((b) => b.text).join("\n").trim());
  const text = response.stop_reason === "refusal" ? REFUSAL_REPLY : written;
  return {
    text,
    route,
    stats,
    usage: {
      input: response.usage.input_tokens,
      cacheRead: response.usage.cache_read_input_tokens ?? 0,
      cacheWrite: response.usage.cache_creation_input_tokens ?? 0,
      output: response.usage.output_tokens,
    },
    latencyMs: Date.now() - started,
  };
}
