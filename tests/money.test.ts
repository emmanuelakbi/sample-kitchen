import { test } from "node:test";
import assert from "node:assert/strict";
import { formatNaira } from "../lib/money.ts";

test("whole naira show without kobo", () => {
  assert.equal(formatNaira(350000), "₦3,500");
});

test("kobo show with two digits", () => {
  assert.equal(formatNaira(250050), "₦2,500.50");
});

test("zero is ₦0", () => {
  assert.equal(formatNaira(0), "₦0");
});
