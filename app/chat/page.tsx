"use client";

import { useState, useRef, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { Linkified } from "@/app/components/Linkified";
import { classifyChatFailure, type ChatFailure } from "@/utils/chatErrors";
import styles from "./chat.module.css";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Send at most this many recent messages to /api/chat, which rejects
// conversations longer than 40. The full history is still saved to Supabase.
const MAX_API_MESSAGES = 30;

// Width of the collapsible left sidebar that lists saved conversations.
const SIDEBAR_WIDTH = 250;

const WELCOME = `Hey! I'm 4UNI 👋

I'm here to help you understand how to study abroad — universities, financial aid, housing, applications, bureaucracy. Everything you wished you'd known earlier.

Where are you from and what would you like to study?`;

// Compact relative time for the chat-history list (e.g. "3h ago").
function timeAgo(iso: string): string {
  const m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  const w = Math.floor(d / 7);
  if (w < 5) return `${w}w ago`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo}mo ago`;
  return `${Math.floor(d / 365)}y ago`;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: WELCOME },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  // Set when the server says today's free messages are used up (the text is
  // the server's own sentence): the input is replaced by that message.
  const [limitMessage, setLimitMessage] = useState<string | null>(null);
  // Why the last action failed, shown above the input. Kept out of `messages`
  // on purpose: it is never sent to the model and never saved.
  const [notice, setNotice] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  // null = the visitor has not toggled the sidebar yet: chat.module.css picks
  // the default by breakpoint (closed on phones, open from 768px up), so the
  // viewport is never read during render.
  const [sidebarOpen, setSidebarOpen] = useState<boolean | null>(null);
  const [conversations, setConversations] = useState<{ id: string; title: string | null; updated_at: string }[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [supabase] = useState(() => createClient());
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // "Ask AI" links elsewhere on the site open /chat?q=<question> or
  // /chat?news=<headline>. Prefill the box rather than auto-sending: for
  // signed-in users the mount effect below restores the last conversation,
  // and an automatic send would race it (and spend an API call unasked).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q")?.trim();
    const headline = params.get("news")?.trim();
    const prefill = q
      || (headline ? `Tell me more about this news: "${headline}". What does it mean for international students?` : "");
    if (!prefill) return;
    // The question comes from the address bar, which exists only in the
    // browser: the server renders an empty box, and filling it any earlier
    // (in the initial state) would make the first client render differ from
    // the server's HTML. Reading it once after mount is the intended use.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInput(prefill);
    textareaRef.current?.focus();
  }, []);

  // On mount, for logged-in users, resume the most recent conversation so the
  // assistant remembers the previous exchange. Anonymous users keep the
  // ephemeral welcome screen. Best-effort: failures only log to the console.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let user: { id: string } | null = null;
      try {
        const { data } = await supabase.auth.getUser();
        user = data.user;
      } catch (e) {
        console.error("Failed to check auth session:", e instanceof Error ? e.message : e);
        return;
      }
      if (!user || cancelled) return;
      setUserId(user.id);

      // RLS scopes both queries to the current user's rows.
      const { data: convs } = await supabase
        .from("conversations")
        .select("id")
        .order("updated_at", { ascending: false })
        .limit(1);
      const conv = convs?.[0];
      if (!conv || cancelled) return;

      const { data: msgs } = await supabase
        .from("messages")
        .select("role, content")
        .eq("conversation_id", conv.id)
        .order("created_at", { ascending: true });
      if (!msgs || msgs.length === 0 || cancelled) return;

      setConversationId(conv.id);
      setMessages(msgs as Message[]);
    })().catch((e) => console.error("Failed to load conversation:", e));
    return () => { cancelled = true; };
  }, [supabase]);

  // Follow sign-in and sign-out that happen while the page is open (for
  // example in another tab), like the Navbar does. Signing in only sets the
  // user id: the effect further down then loads that user's list, and the
  // conversation on screen is left alone. INITIAL_SESSION is ignored because
  // the effect above already reads the user on mount. No Supabase call is made
  // inside the callback (the auth client holds a lock while it runs).
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session?.user) {
        setUserId(session.user.id);
      } else if (event === "SIGNED_OUT") {
        setUserId(null);
        setConversations([]);
        setConversationId(null);
        setEditingId(null);
      }
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  // Load the list of past conversations for the history dropdown (RLS-scoped).
  const loadConversations = async () => {
    if (!userId) return;
    try {
      const { data } = await supabase
        .from("conversations")
        .select("id, title, updated_at")
        .order("updated_at", { ascending: false });
      setConversations(data ?? []);
    } catch (e) {
      console.error("Failed to load conversations:", e);
    }
  };

  // Rename a conversation. Title is capped like on creation.
  const renameConversation = async (id: string, title: string) => {
    const finalTitle = title.trim().slice(0, 60) || "Untitled chat";
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, title: finalTitle } : c)));
    setEditingId(null);
    try {
      const { error } = await supabase.from("conversations").update({ title: finalTitle }).eq("id", id);
      if (error) throw error;
    } catch (e) {
      console.error("Failed to rename conversation:", e);
    }
  };

  // Delete a conversation and its messages (the database deletes the messages
  // with it: "on delete cascade" in supabase/conversations.sql).
  const deleteConversation = async (id: string) => {
    if (!window.confirm("Delete this chat? This cannot be undone.")) return;
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (id === conversationId) startNewChat();
    try {
      const { error } = await supabase.from("conversations").delete().eq("id", id);
      if (error) throw error;
    } catch (e) {
      console.error("Failed to delete conversation:", e);
      // The chat is still stored: put it back in the list and say so, instead
      // of letting the student believe it is gone.
      loadConversations();
      setNotice("That chat could not be deleted. Please try again.");
    }
  };

  // Keep the sidebar list in sync: load it as soon as we know who the user is.
  useEffect(() => {
    // loadConversations only sets state after its request has answered, never
    // while the effect is running; the rule cannot see past the await.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (userId) loadConversations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // Reopen a past conversation (any signed-in user; RLS returns only their own).
  const openConversation = async (id: string) => {
    try {
      const { data: msgs, error } = await supabase
        .from("messages")
        .select("role, content")
        .eq("conversation_id", id)
        .order("created_at", { ascending: true });
      if (error) throw error;
      setConversationId(id);
      setMessages(msgs && msgs.length > 0 ? (msgs as Message[]) : [{ role: "assistant", content: WELCOME }]);
      setLimitMessage(null);
      setNotice(null);
    } catch (e) {
      console.error("Failed to open conversation:", e);
    }
  };

  // Persist the user message (creating the conversation on first send) and
  // return the conversation id, or null if not logged in / the save failed.
  // Called only once the answer has arrived, so a message that failed and was
  // sent again is stored once.
  const persistUserMessage = async (userText: string): Promise<string | null> => {
    if (!userId) return null;
    try {
      let convId = conversationId;
      if (!convId) {
        const { data, error } = await supabase
          .from("conversations")
          .insert({ user_id: userId, title: userText.slice(0, 40) })
          .select("id")
          .single();
        if (error || !data) throw error ?? new Error("no conversation id");
        convId = data.id;
        setConversationId(convId);
      }
      const { error: msgErr } = await supabase
        .from("messages")
        .insert({ conversation_id: convId, role: "user", content: userText });
      if (msgErr) throw msgErr;
      return convId;
    } catch (e) {
      console.error("Failed to save user message:", e);
      return null;
    }
  };

  // Persist the assistant reply and bump the conversation's updated_at so it
  // resurfaces as the most recent one on the next visit.
  const persistAssistantMessage = async (convId: string, assistantText: string) => {
    try {
      const { error: msgErr } = await supabase
        .from("messages")
        .insert({ conversation_id: convId, role: "assistant", content: assistantText });
      if (msgErr) throw msgErr;
      const { error: updErr } = await supabase
        .from("conversations")
        .update({ updated_at: new Date().toISOString() })
        .eq("id", convId);
      if (updErr) throw updErr;
    } catch (e) {
      console.error("Failed to save assistant message:", e);
    }
  };

  // Start a fresh conversation. The previous one stays saved in Supabase.
  const startNewChat = () => {
    setMessages([{ role: "assistant", content: WELCOME }]);
    setConversationId(null);
    setInput("");
    setLimitMessage(null);
    setNotice(null);
  };

  // Below 768px the sidebar is an overlay drawer: close it after a pick so the
  // conversation is visible again. Called from click handlers only, never
  // during render. Same breakpoint as chat.module.css.
  const closeSidebarOnPhone = () => {
    if (!window.matchMedia("(min-width: 768px)").matches) setSidebarOpen(false);
  };

  const sendMessage = async (text?: string) => {
    const content = text ?? input;
    if (!content.trim() || loading) return;

    const userMessage: Message = { role: "user", content };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setNotice(null);
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setLoading(true);

    // A message that got no answer leaves no trace in the conversation: its
    // bubble is removed and the text goes back in the input, ready to be sent
    // again. Nothing was saved yet, so a retry cannot store it twice. Only the
    // daily cap swaps the input for the limit message; anything else is a
    // notice above the input.
    const giveBack = (failure: ChatFailure) => {
      setMessages((prev) => (prev[prev.length - 1] === userMessage ? prev.slice(0, -1) : prev));
      setInput((prev) => (prev.trim() ? `${content}\n${prev}` : content));
      if (failure.retryable) setNotice(failure.message);
      else setLimitMessage(failure.message);
    };

    try {
      let response: Response;
      try {
        response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // Only send the most recent messages to stay under the API's 40-message
          // limit; the full history remains saved in Supabase.
          body: JSON.stringify({ messages: newMessages.slice(-MAX_API_MESSAGES) }),
        });
      } catch (err) {
        // No response at all (offline, connection dropped): same wording as a 503.
        console.error("Chat request failed:", err instanceof Error ? err.message : err);
        giveBack(classifyChatFailure(503, null));
        return;
      }

      // The body may not be JSON (a proxy or the host's own error page).
      const data = await response.json().catch(() => null);
      if (!response.ok || typeof data?.message !== "string" || !data.message) {
        const failure = classifyChatFailure(response.status, data);
        console.error(`Chat request failed (${response.status}, ${failure.code})`);
        giveBack(failure);
        return;
      }

      setMessages([...newMessages, { role: "assistant", content: data.message }]);
      // Save the exchange now that it is complete (best-effort, signed-in users
      // only), then refresh the sidebar so new conversations and timestamps
      // show up right away.
      const convId = await persistUserMessage(content);
      if (convId) {
        await persistAssistantMessage(convId, data.message);
        loadConversations();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const renderContent = (text: string, role: "user" | "assistant") => {
    const parts: React.ReactNode[] = [];
    const segments = text.split(/(LISTA:[\s\S]*?FINE_LISTA)/g);

    segments.forEach((seg, idx) => {
      const listMatch = seg.match(/LISTA:([\s\S]*?)FINE_LISTA/);
      if (listMatch) {
        const rows = listMatch[1].trim().split("\n").filter(r => r.includes("|"));
        parts.push(
          <div key={idx} className="flex flex-col gap-2 my-4">
            {rows.map((row, j) => {
              const [title, desc] = row.split("|").map(s => s.trim());
              return (
                <div
                  key={j}
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    padding: "14px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 5,
                    transition: "border-color 0.2s ease",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--border-strong)")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
                >
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", letterSpacing: "-0.1px" }}>{title}</span>
                  <span style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.65 }}>{desc}</span>
                </div>
              );
            })}
          </div>
        );
      } else if (seg.trim()) {
        parts.push(
          <div
            key={idx}
            style={{
              fontSize: 14,
              lineHeight: 1.75,
              whiteSpace: "pre-wrap",
              color: role === "assistant" ? "var(--text-1)" : "var(--text-1)",
              letterSpacing: role === "assistant" ? "-0.1px" : "0",
            }}
          >
            {role === "assistant" ? <Linkified text={seg.trim()} /> : seg.trim()}
          </div>
        );
      }
    });

    return parts;
  };

  return (
    <div
      className={styles.root}
      data-sidebar={sidebarOpen === null ? "auto" : sidebarOpen ? "open" : "closed"}
      style={{ display: "flex", background: "var(--bg)", "--chat-sidebar-width": `${SIDEBAR_WIDTH}px` } as React.CSSProperties}
    >
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          position: "relative",
        }}
      >
      {/* ── Subtle radial glow behind content ── */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          maxWidth: "100%",
          height: 400,
          background: "radial-gradient(ellipse at center, rgba(201,163,92,0.045) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Left sidebar: new chat + saved conversations (collapsible) ──
          Until the visitor toggles it (sidebarOpen === null) both the sidebar
          and the open button are rendered and chat.module.css shows one of
          them by breakpoint. z-index and display live in the CSS module. */}
      {sidebarOpen === true && (
        <div className={styles.backdrop} aria-hidden onClick={() => setSidebarOpen(false)} />
      )}
      {sidebarOpen !== false && (
        <aside
          className={styles.sidebar}
          style={{
            position: "fixed",
            top: 96,
            left: 0,
            bottom: 0,
            width: SIDEBAR_WIDTH,
            flexDirection: "column",
            background: "var(--bg)",
            borderRight: "1px solid var(--border-strong)",
            padding: "14px 10px 16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 6px 10px" }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "var(--text-3)" }}>CHATS</span>
            <button
              onClick={() => setSidebarOpen(false)}
              title="Hide sidebar"
              aria-label="Hide sidebar"
              style={{ padding: "3px 8px", borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
            >
              «
            </button>
          </div>

          {/* New chat — available to everyone */}
          <button
            onClick={() => { startNewChat(); closeSidebarOnPhone(); }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              width: "100%",
              padding: "9px 12px",
              borderRadius: 9,
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              color: "var(--text-2)",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "color 0.15s ease, border-color 0.15s ease",
              marginBottom: 12,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "var(--text-1)"; e.currentTarget.style.borderColor = "var(--accent-border)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "var(--text-2)"; e.currentTarget.style.borderColor = "var(--border-strong)"; }}
          >
            <span style={{ fontSize: 15, lineHeight: 1 }}>+</span> New chat
          </button>

          {userId ? (
            <>
              <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 }}>
                {conversations.length === 0 ? (
                  <div style={{ padding: "14px 12px", fontSize: 12, color: "var(--text-3)" }}>No past chats yet.</div>
                ) : (
                  conversations.map((c) => (
                    <div
                      key={c.id}
                      className="chat-history-item"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        borderRadius: 8,
                        background: c.id === conversationId ? "var(--surface-2)" : "transparent",
                      }}
                    >
                      {editingId === c.id ? (
                        <input
                          autoFocus
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onBlur={() => renameConversation(c.id, editingTitle)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") { e.preventDefault(); renameConversation(c.id, editingTitle); }
                            if (e.key === "Escape") setEditingId(null);
                          }}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: "9px 12px",
                            borderRadius: 8,
                            border: "1px solid var(--accent-border)",
                            background: "var(--bg)",
                            color: "var(--text-1)",
                            fontSize: 13,
                            fontFamily: "inherit",
                            outline: "none",
                          }}
                        />
                      ) : (
                        <>
                          <button
                            onClick={() => { openConversation(c.id); closeSidebarOnPhone(); }}
                            style={{
                              flex: 1,
                              minWidth: 0,
                              textAlign: "left",
                              padding: "9px 12px",
                              borderRadius: 8,
                              border: "none",
                              background: "transparent",
                              color: "var(--text-1)",
                              fontSize: 13,
                              fontFamily: "inherit",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                            }}
                          >
                            <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {c.title || "Untitled chat"}
                            </span>
                            <span style={{ flexShrink: 0, fontSize: 10, color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>
                              {timeAgo(c.updated_at)}
                            </span>
                          </button>

                          <div className="chat-history-actions" style={{ display: "flex", gap: 2, paddingRight: 6, flexShrink: 0 }}>
                            <button
                              onClick={() => { setEditingId(c.id); setEditingTitle(c.title || ""); }}
                              title="Rename"
                              aria-label="Rename chat"
                              style={{ padding: 5, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer", display: "flex" }}
                              onMouseEnter={e => (e.currentTarget.style.color = "var(--text-1)")}
                              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
                            >
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                <path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => deleteConversation(c.id)}
                              title="Delete"
                              aria-label="Delete chat"
                              style={{ padding: 5, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer", display: "flex" }}
                              onMouseEnter={e => (e.currentTarget.style.color = "#f87171")}
                              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
                            >
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                <path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                              </svg>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))
                )}
              </div>
            </>
          ) : (
            <div style={{ padding: "10px 6px", fontSize: 12, color: "var(--text-3)", lineHeight: 1.5 }}>
              Sign in to save your conversations and reopen them here.
            </div>
          )}
        </aside>
      )}
      {sidebarOpen !== true && (
        <button
          className={styles.openButton}
          onClick={() => setSidebarOpen(true)}
          title="Show chats"
          aria-label="Show chats"
          style={{
            position: "fixed",
            top: 120,
            left: 16,
            zIndex: 15,
            padding: "7px 14px",
            borderRadius: 9,
            border: "1px solid var(--border-strong)",
            background: "var(--surface)",
            color: "var(--text-2)",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "color 0.15s ease, border-color 0.15s ease",
          }}
          onMouseEnter={e => { e.currentTarget.style.color = "var(--text-1)"; e.currentTarget.style.borderColor = "var(--accent-border)"; }}
          onMouseLeave={e => { e.currentTarget.style.color = "var(--text-2)"; e.currentTarget.style.borderColor = "var(--border-strong)"; }}
        >
          ☰ Chats
        </button>
      )}

      {/* ── Messages scroll area (shifted right when the sidebar is open on
          desktop: margin-left is set in chat.module.css) ── */}
      <div
        className={styles.messages}
        style={{
          flex: 1,
          overflowY: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className={styles.messagesInner}
          style={{
            maxWidth: 680,
            margin: "0 auto",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          {messages.map((msg, i) => {
            const isLast = i === messages.length - 1;
            let text = msg.content;
            let options: string[] = [];
            if (msg.role === "assistant") {
              const match = msg.content.match(/OPZIONI:\s*(.+)\|(.+)$/m);
              if (match) {
                options = [match[1].trim(), match[2].trim()];
                text = msg.content.replace(/OPZIONI:.*$/m, "").trim();
              }
            }

            const isAssistant = msg.role === "assistant";

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0,
                  animation: "fadeUp 0.4s ease-out both",
                  animationDelay: `${Math.min(i * 0.04, 0.2)}s`,
                  paddingBottom: 32,
                  borderBottom: i < messages.length - 1 ? "1px solid var(--border)" : "none",
                  marginBottom: i < messages.length - 1 ? 32 : 0,
                }}
              >
                {/* Role label row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  {isAssistant ? (
                    /* 4UNI icon — small violet square with "4" */
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 6,
                        background: "linear-gradient(135deg, #c9a35c 0%, #c9a35c 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        boxShadow: "0 0 12px rgba(201,163,92,0.35)",
                      }}
                    >
                      <span style={{ fontSize: 11, fontWeight: 800, color: "white", lineHeight: 1 }}>4</span>
                    </div>
                  ) : (
                    /* User icon — neutral circle */
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: "var(--surface-2)",
                        border: "1px solid var(--border-strong)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden>
                        <circle cx="8" cy="5" r="2.5" stroke="var(--text-2)" strokeWidth="1.5"/>
                        <path d="M2.5 13.5c0-3.04 2.46-5.5 5.5-5.5s5.5 2.46 5.5 5.5" stroke="var(--text-2)" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  )}

                  <span
                    style={{
                      fontSize: 11,
                      fontFamily: "var(--font-mono), ui-monospace, monospace",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: isAssistant ? "var(--accent)" : "var(--text-3)",
                    }}
                  >
                    {isAssistant ? "4UNI" : "You"}
                  </span>
                </div>

                {/* Message content */}
                <div style={{ paddingLeft: 32, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    {renderContent(text, msg.role)}
                  </div>

                  {/* OPZIONI option chips */}
                  {options.length === 2 && isLast && !loading && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                        marginTop: 12,
                      }}
                    >
                      {options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => sendMessage(opt)}
                          style={{
                            padding: "9px 16px",
                            borderRadius: 8,
                            border: "1px solid var(--border-strong)",
                            background: "var(--surface)",
                            color: "var(--text-1)",
                            fontSize: 13,
                            fontWeight: 500,
                            cursor: "pointer",
                            transition: "all 0.18s ease",
                            letterSpacing: "-0.1px",
                            textAlign: "left",
                          }}
                          onMouseEnter={e => {
                            const el = e.currentTarget;
                            el.style.background = "var(--surface-2)";
                            el.style.borderColor = "var(--accent-border)";
                            el.style.color = "var(--accent)";
                            el.style.transform = "translateY(-1px)";
                          }}
                          onMouseLeave={e => {
                            const el = e.currentTarget;
                            el.style.background = "var(--surface)";
                            el.style.borderColor = "var(--border-strong)";
                            el.style.color = "var(--text-1)";
                            el.style.transform = "translateY(0)";
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* ── Loading state ── */}
          {loading && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 0,
                animation: "fadeUp 0.3s ease-out both",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    background: "linear-gradient(135deg, #c9a35c 0%, #c9a35c 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "0 0 12px rgba(201,163,92,0.35)",
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 800, color: "white", lineHeight: 1 }}>4</span>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: "var(--font-mono), ui-monospace, monospace",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                  }}
                >
                  4UNI
                </span>
              </div>

              <div style={{ paddingLeft: 32 }}>
                <LoadingPulse />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* ── Input bar — fixed bottom (shifted right when the sidebar is open on
          desktop: left is set in chat.module.css) ── */}
      <div
        className={styles.inputBar}
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          zIndex: 20,
          padding: "16px 20px 20px",
          background: "linear-gradient(to top, var(--bg) 70%, transparent)",
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto", width: "100%" }}>
          {notice && (
            <div
              role="alert"
              style={{
                marginBottom: 8,
                padding: "10px 14px",
                borderRadius: 10,
                background: "var(--surface)",
                border: "1px solid rgba(248,113,113,0.45)",
                fontSize: 13,
                color: "var(--text-1)",
                lineHeight: 1.5,
              }}
            >
              {notice}
            </div>
          )}
          {limitMessage ? (
            <div
              role="status"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "14px 16px",
                borderRadius: 14,
                background: "var(--accent-dim)",
                border: "1px solid var(--accent-border)",
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", letterSpacing: "-0.1px", lineHeight: 1.45 }}>
                {limitMessage}
              </span>
              <span style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.4 }}>
                More messages will be available with 4UNI Premium, which is not available yet.
              </span>
            </div>
          ) : (
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-strong)",
              borderRadius: 14,
              overflow: "hidden",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            }}
            onFocusCapture={e => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.borderColor = "var(--accent-border)";
              el.style.boxShadow = "0 0 0 3px var(--accent-dim)";
            }}
            onBlurCapture={e => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.borderColor = "var(--border-strong)";
              el.style.boxShadow = "none";
            }}
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about studying in Europe..."
              rows={1}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: 14,
                color: "var(--text-1)",
                padding: "14px 16px 4px",
                resize: "none",
                maxHeight: 144,
                lineHeight: 1.65,
                fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
                letterSpacing: "-0.1px",
              }}
              onInput={(e) => {
                const t = e.target as HTMLTextAreaElement;
                t.style.height = "auto";
                t.style.height = t.scrollHeight + "px";
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "6px 10px 10px 16px",
              }}
            >
              <span
                style={{ fontWeight: 700,
                  fontSize: 11,
                  fontFamily: "var(--font-mono), ui-monospace, monospace",
                  color: "var(--text-3)",
                  letterSpacing: "0.04em",
                }}
                className="hidden sm:block"
              >
                Enter to send · Shift+Enter for newline
              </span>
              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                style={{
                  marginLeft: "auto",
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: input.trim() && !loading ? "var(--accent)" : "var(--surface-2)",
                  border: "none",
                  cursor: input.trim() && !loading ? "pointer" : "default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.18s ease",
                  opacity: input.trim() && !loading ? 1 : 0.35,
                  flexShrink: 0,
                }}
                onMouseEnter={e => {
                  if (!loading && input.trim()) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.06)";
                  }
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                }}
                onMouseDown={e => {
                  if (!loading && input.trim()) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.94)";
                  }
                }}
                onMouseUp={e => {
                  if (!loading && input.trim()) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.06)";
                  }
                }}
                aria-label="Send message"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
          )}

          {/* Powered-by label */}
          <p
            style={{ fontWeight: 700,
              textAlign: "center",
              marginTop: 10,
              fontSize: 11,
              color: "var(--text-3)",
              fontFamily: "var(--font-mono), ui-monospace, monospace",
              letterSpacing: "0.04em",
            }}
          >
            4UNI can make mistakes. Verify important information.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}

/* ── Isolated loading component (same file) ── */
function LoadingPulse() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, height: 24 }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            display: "block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--accent)",
            opacity: 0.7,
            animation: "loadingDot 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.18}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes loadingDot {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.35; }
          40% { transform: scale(1); opacity: 0.85; }
        }
      `}</style>
    </div>
  );
}
