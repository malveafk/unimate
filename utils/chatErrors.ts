// Why a chat message failed, in terms both sides of /api/chat agree on.
//
// Until December 2026 the route answered 429 for three different things (the
// daily cap, the per-minute burst limit, and a failure of the quota check
// itself) and the page turned every 429 into a permanent "you've used your free
// messages, upgrade to Premium" screen. A database hiccup therefore looked like
// a paywall. The server now says which one it is with a `code`, and the page
// decides what to show from that code, not from the status alone.
//
// No imports: used by the route (server), by the chat pages (browser) and by
// the unit tests.

export type ChatErrorCode =
  /** The student has sent today's free messages. Resets at midnight UTC. */
  | "daily_limit"
  /** Too many requests in a minute from one address. Goes away by itself. */
  | "rate_limited"
  /** We could not check the quota or reach the model. Not the student's fault, nothing was spent. */
  | "unavailable"
  /** The request itself was wrong (empty, malformed, too long). */
  | "invalid"
  /** Anything else. */
  | "error";

export const CHAT_ERROR_MESSAGES: Record<ChatErrorCode, string> = {
  daily_limit: "You've used your free messages for today. They reset at midnight (UTC), so you can keep chatting tomorrow.",
  rate_limited: "You're sending messages very quickly. Wait a minute and try again.",
  unavailable: "The assistant is not available right now. Nothing was counted against your free messages: please try again in a few minutes.",
  invalid: "That message could not be sent. Please try again.",
  error: "Something went wrong. Nothing was counted against your free messages: please try again in a moment.",
};

export type ChatFailure = {
  code: ChatErrorCode;
  /** Text to show the student. */
  message: string;
  /** Only the daily cap ends the session; everything else can be retried. */
  retryable: boolean;
};

const CODES = Object.keys(CHAT_ERROR_MESSAGES) as ChatErrorCode[];

/**
 * Turns a failed response from /api/chat into what the page should do.
 * `status` is the HTTP status, `body` the parsed JSON (or anything else when
 * the body was not JSON).
 *
 * The code in the body wins. The fallbacks by status exist for answers that do
 * not come from our route at all (a proxy, the host's own error page): a bare
 * 429 from somewhere else is treated as "slow down", never as the daily cap,
 * because only our route knows how many messages a student has sent.
 */
export function classifyChatFailure(status: number, body: unknown): ChatFailure {
  const record = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  const sentCode = typeof record.code === "string" ? record.code : null;
  const code: ChatErrorCode =
    sentCode !== null && (CODES as string[]).includes(sentCode)
      ? (sentCode as ChatErrorCode)
      : status === 429
        ? "rate_limited"
        : status === 400 || status === 413
          ? "invalid"
          : status === 502 || status === 503 || status === 504
            ? "unavailable"
            : "error";

  // Our own route sends a human sentence in `error`; keep it when the code came
  // from us, so the server stays the one place that words the message.
  const sentMessage = typeof record.error === "string" && record.error.trim() !== "" ? record.error : null;
  const message = sentCode === code && sentMessage ? sentMessage : CHAT_ERROR_MESSAGES[code];

  return { code, message, retryable: code !== "daily_limit" };
}

/** The body the route sends for a failure. */
export function chatErrorBody(code: ChatErrorCode, message: string = CHAT_ERROR_MESSAGES[code]) {
  return { error: message, code };
}
