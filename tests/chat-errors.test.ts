// A failed chat message is not a paywall (audit, December 2026).
//
// The chat page used to show "you've used your free messages, upgrade to
// Premium" for EVERY 429, and the route answered 429 for three unrelated
// things. classifyChatFailure() is now the one place that decides what a
// failure means; these tests pin the rule that only a real, server-declared
// daily limit ends the session.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { classifyChatFailure, chatErrorBody, CHAT_ERROR_MESSAGES, type ChatErrorCode } from "../utils/chatErrors";

test("the daily limit is the only failure that cannot be retried", () => {
  const failure = classifyChatFailure(429, chatErrorBody("daily_limit"));
  assert.equal(failure.code, "daily_limit");
  assert.equal(failure.retryable, false);
  assert.match(failure.message, /reset/i, "the student is not told that the limit resets");

  const others: ChatErrorCode[] = ["rate_limited", "unavailable", "invalid", "error"];
  for (const code of others) {
    assert.equal(classifyChatFailure(500, chatErrorBody(code)).retryable, true, `${code} was treated as final`);
  }
});

test("a 429 for sending too fast is not the daily limit", () => {
  const failure = classifyChatFailure(429, chatErrorBody("rate_limited"));
  assert.equal(failure.code, "rate_limited");
  assert.equal(failure.retryable, true);
});

test("a 429 that does not come from our route is never read as 'quota used up'", () => {
  // A proxy or the host can answer 429 on its own, with any body or none.
  for (const body of [null, undefined, "Too Many Requests", {}, { error: "slow down" }, { code: 42 }, { code: "something-new" }]) {
    const failure = classifyChatFailure(429, body);
    assert.equal(failure.code, "rate_limited", `body ${JSON.stringify(body)} gave ${failure.code}`);
    assert.equal(failure.retryable, true);
  }
});

test("a quota check that failed on our side is 'unavailable', not a limit", () => {
  const failure = classifyChatFailure(503, chatErrorBody("unavailable"));
  assert.equal(failure.code, "unavailable");
  assert.equal(failure.retryable, true);
  assert.match(failure.message, /nothing was counted/i);
});

test("gateway errors without a body are 'unavailable'; other statuses are a plain error", () => {
  assert.equal(classifyChatFailure(502, "<html>Bad Gateway</html>").code, "unavailable");
  assert.equal(classifyChatFailure(503, null).code, "unavailable");
  assert.equal(classifyChatFailure(504, null).code, "unavailable");
  assert.equal(classifyChatFailure(500, null).code, "error");
  assert.equal(classifyChatFailure(400, null).code, "invalid");
  assert.equal(classifyChatFailure(413, null).code, "invalid");
});

test("the server's own wording is kept when it sent the code, and replaced when it did not", () => {
  const custom = classifyChatFailure(400, chatErrorBody("invalid", "This conversation is too long. Please start a new chat."));
  assert.equal(custom.message, "This conversation is too long. Please start a new chat.");

  // A foreign body's text is not shown: it may be HTML or a stack trace.
  const foreign = classifyChatFailure(500, { error: "TypeError: cannot read properties of undefined" });
  assert.equal(foreign.message, CHAT_ERROR_MESSAGES.error);
});

test("no message promises a product that cannot be bought", () => {
  for (const [code, message] of Object.entries(CHAT_ERROR_MESSAGES)) {
    assert.ok(!/premium|upgrade/i.test(message), `${code}: "${message}"`);
  }
});

// The route is what creates these answers. It cannot be run here (it needs the
// Next request context, Supabase and the model), so this checks its source for
// the two mistakes the audit found: a 429 for a failure that is ours, and a
// failure answered without a code.
test("the route never answers a failure without a code, and never 429 for its own errors", () => {
  const source = fs.readFileSync(path.join(__dirname, "../app/api/chat/route.ts"), "utf8");

  const bareErrors = source.match(/NextResponse\.json\(\s*\{\s*error:/g) ?? [];
  assert.equal(bareErrors.length, 0, "a failure is returned without going through chatErrorBody");

  const statuses = [...source.matchAll(/fail\("([a-z_]+)",\s*(\d{3})/g)].map((m) => ({ code: m[1], status: Number(m[2]) }));
  assert.ok(statuses.length >= 5, "expected the route's failures to go through fail(code, status)");
  for (const { code, status } of statuses) {
    if (status === 429) assert.ok(code === "daily_limit" || code === "rate_limited", `429 used for "${code}"`);
    if (code === "unavailable") assert.equal(status, 503);
    if (code === "invalid") assert.equal(status, 400);
  }

  // Validation happens before the quota is touched.
  assert.ok(source.indexOf("sanitizeMessages(raw)") < source.indexOf('rpc("consume_message_quota"'), "the quota is consumed before the request is validated");
  // A message that got no answer is given back.
  assert.ok((source.match(/await refundMessage\(quotaKey\)/g) ?? []).length >= 2, "a failed answer is not refunded");
});
