import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSavedTheme } from "./theme.ts";

test("keeps light and dark", () => {
  assert.equal(parseSavedTheme("light"), "light");
  assert.equal(parseSavedTheme("dark"), "dark");
});

test("falls back to system for anything else", () => {
  for (const value of ["system", "", "Dark", "blue", null, undefined]) {
    assert.equal(parseSavedTheme(value), "system");
  }
});
