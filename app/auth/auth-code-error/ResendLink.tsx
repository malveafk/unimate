"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import AuthModal from "../../components/AuthModal";
import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";

interface Props {
  // True when the link that failed was a password reset one (?type=recovery).
  recovery: boolean;
}

// The two ways out of the "link expired" page: sign in, or get a fresh link.
export default function ResendLink({ recovery }: Props) {
  const router = useRouter();
  const [authOpen, setAuthOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [offline, setOffline] = useState(false);

  async function handleAuthClose() {
    setAuthOpen(false);
    // AuthModal closes itself after a successful sign-in: do not leave a
    // signed-in user on an error page.
    try {
      const { data } = await createClient().auth.getSession();
      if (data.session) router.push("/");
    } catch {
      // Stay on the page.
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(false);
    setOffline(false);
    setLoading(true);
    // A request that never reached Supabase (no connection, timeout) says
    // nothing about the account, so it is safe, and honest, to report it.
    let unreachable = false;
    try {
      const supabase = createClient();
      const { error } = recovery
        ? await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
          })
        : await supabase.auth.resend({
            type: "signup",
            email,
            options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
          });
      unreachable = isAuthRetryableFetchError(error);
    } catch {
      unreachable = true;
    }
    setLoading(false);
    if (unreachable) {
      setOffline(true);
      return;
    }
    // Same answer for everything Supabase itself replied, so this form cannot
    // be used to find out which addresses have an account.
    setSent(true);
  }

  return (
    <div style={{ marginTop: 28, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <button
        type="button"
        onClick={() => setAuthOpen(true)}
        className="btn-primary"
        style={{ justifyContent: "center", cursor: "pointer" }}
      >
        Back to sign in
      </button>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          borderRadius: 20,
          padding: 24,
          display: "flex", flexDirection: "column", gap: 12,
          textAlign: "left",
        }}
      >
        <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0 }}>
          {recovery
            ? "Enter your email and we'll send you a new link to reset your password."
            : "Enter your email and we'll send you a new link to confirm your account."}
        </p>
        <input
          type="email"
          placeholder="Email"
          aria-label="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{
            padding: "11px 14px", borderRadius: 10,
            border: "1px solid var(--border)", background: "var(--surface-2)",
            color: "var(--text-1)", fontSize: 14, outline: "none",
            transition: "border-color 0.15s",
          }}
          onFocus={e => (e.currentTarget.style.borderColor = "var(--border-strong)")}
          onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
        />
        <button
          type="submit"
          disabled={loading}
          className="btn-ghost"
          style={{ justifyContent: "center", cursor: "pointer", opacity: loading ? 0.6 : 1 }}
        >
          {loading ? "Sending…" : "Send me a new link"}
        </button>
        {sent && (
          <p role="status" style={{ fontSize: 12, color: "var(--green)", margin: 0 }}>
            If an account exists for this address, we just sent a new link.
          </p>
        )}
        {offline && (
          <p role="alert" style={{ fontSize: 12, color: "#f87171", margin: 0 }}>
            We could not reach the server, so nothing was sent. Check your connection and try again.
          </p>
        )}
      </form>

      {/* The page centres its text; the modal is written for left-aligned text. */}
      <div style={{ textAlign: "left" }}>
        <AnimatePresence>
          {authOpen && <AuthModal onClose={handleAuthClose} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
