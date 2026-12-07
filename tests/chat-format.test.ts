import { test } from "node:test";
import assert from "node:assert/strict";
import { stripBold } from "../utils/knowledge/chat";

test("stripBold removes bold markers and keeps the words", () => {
  assert.equal(stripBold("Deadline: **26 January 2027 at 15:00**."), "Deadline: 26 January 2027 at 15:00.");
  assert.equal(stripBold("**Tuition** is free, **living** is not."), "Tuition is free, living is not.");
});

test("stripBold leaves everything else alone", () => {
  const reply = "LISTA:\nTU Munich | Munich\nFINE_LISTA\nSources: https://example.org/a_b (verified 25/11/2026)\n2 * 3 = 6";
  assert.equal(stripBold(reply), reply);
  // An unmatched pair, or one split across lines, is not bold: do not guess.
  assert.equal(stripBold("a ** b"), "a ** b");
  assert.equal(stripBold("**a\nb**"), "**a\nb**");
});
