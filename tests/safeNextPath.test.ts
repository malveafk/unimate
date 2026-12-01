// Redirect validation (audit, December 2026: open redirect in /auth/callback).
//
//   npm test
//
// The property that matters is not "which string comes back" but "where does
// the browser end up": whatever `next` an attacker writes, the URL the routes
// build from it must still be on our own origin. Every case below is checked
// against that property, the same way /auth/callback and /auth/confirm use the
// helper: new URL(safeNextPath(next), origin).

import { test } from "node:test";
import assert from "node:assert/strict";
import { safeNextPath } from "../utils/safeNextPath";

const ORIGIN = "https://www.4uni.online";
const landsOn = (next: string | null | undefined, fallback?: string) =>
  new URL(safeNextPath(next, fallback), ORIGIN);

test("ordinary paths on the site are kept as they are", () => {
  assert.equal(safeNextPath("/"), "/");
  assert.equal(safeNextPath("/auth/reset-password"), "/auth/reset-password");
  assert.equal(safeNextPath("/universities/maastricht?tab=costs#fees"), "/universities/maastricht?tab=costs#fees");
  assert.equal(safeNextPath("/chat?q=Tell%20me%20about%20Bocconi"), "/chat?q=Tell%20me%20about%20Bocconi");
});

test("a missing value falls back, to '/' or to the caller's default", () => {
  assert.equal(safeNextPath(null), "/");
  assert.equal(safeNextPath(undefined), "/");
  assert.equal(safeNextPath(""), "/");
  assert.equal(safeNextPath(null, "/auth/reset-password"), "/auth/reset-password");
});

// Each of these was, or could be, a way off the site. The first three are the
// ones the audit asked for by name.
const HOSTILE: [string, string][] = [
  ["@altrosito.com", "user-info trick: origin + '@host' is read as host"],
  ["//evil.com", "protocol-relative URL"],
  ["https://evil.com", "absolute URL"],
  ["http://evil.com/path", "absolute URL, http"],
  [".evil.com", "origin + '.host' is a different host"],
  [":pw@evil.com/x", "user-info with password"],
  ["/\\evil.com", "backslash read as a slash by browsers"],
  ["\\\\evil.com", "two backslashes"],
  ["/\t/evil.com", "tab removed by the URL parser, leaving //evil.com"],
  ["/\n/evil.com", "newline removed by the URL parser"],
  ["/.//evil.com", "dot segment removed by the URL parser, leaving //evil.com"],
  ["/..//evil.com", "double-dot segment, same result"],
  ["///evil.com", "three slashes"],
  ["javascript:alert(1)", "script URL"],
  ["data:text/html,<script>alert(1)</script>", "data URL"],
  [" /evil", "leading space"],
  ["evil.com", "bare host"],
  ["?next=//evil.com", "query only"],
];

for (const [value, why] of HOSTILE) {
  test(`stays on the site: ${JSON.stringify(value)} (${why})`, () => {
    const url = landsOn(value);
    assert.equal(url.origin, ORIGIN, `ended up on ${url.origin}`);
    // And it is refused outright rather than half-accepted: the user lands on the fallback.
    assert.equal(safeNextPath(value), "/");
    assert.equal(safeNextPath(value, "/auth/reset-password"), "/auth/reset-password");
  });
}

test("what comes back is always a single-slash path, never a URL", () => {
  const samples = ["/", "/a/b", "/a?b=1", "/a#c", ...HOSTILE.map(([value]) => value)];
  for (const value of samples) {
    const result = safeNextPath(value);
    assert.ok(result.startsWith("/"), `${JSON.stringify(value)} gave ${JSON.stringify(result)}`);
    assert.ok(!result.startsWith("//"), `${JSON.stringify(value)} gave ${JSON.stringify(result)}`);
    assert.ok(!result.includes("\\"), `${JSON.stringify(value)} gave ${JSON.stringify(result)}`);
  }
});

test("a path that merely mentions another site is still a path on ours", () => {
  // Not an attack: the other host is inside the query string, where it is data.
  const url = landsOn("/chat?q=https://evil.com");
  assert.equal(url.origin, ORIGIN);
  assert.equal(url.pathname, "/chat");
});
