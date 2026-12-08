import assert from "node:assert/strict";
import test from "node:test";
import { assertValidEntryLine } from "../src/entry-gate.ts";
import { diaryLine } from "../src/diary-line.ts";

test("selected diary line passes the entry gate", () => {
  assert.doesNotThrow(() => assertValidEntryLine(diaryLine));
});

test("decimal precision does not count as a second sentence", () => {
  assert.doesNotThrow(() => assertValidEntryLine("Mina Park is now 0.87."));
});

test("rejects entries outside the text contract", () => {
  for (const text of ["", "   ", "one\nline.", "One. Two.", "one sentence", `${"x".repeat(280)}.`]) {
    assert.throws(() => assertValidEntryLine(text));
  }
});

test("accepts the maximum 280-byte size", () => {
  assert.doesNotThrow(() => assertValidEntryLine(`${"x".repeat(279)}.`));
});
