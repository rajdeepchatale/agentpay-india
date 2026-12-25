import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { refusalLine } from "./refusal.ts";
import { checkSearchIntent } from "@/lib/guardrails/engine";

/* A Marathi buyer was refused in Hinglish: the engine's sentence was fixed. */

function refusal(lang: "hi" | "mr" | "hinglish" | "en") {
  const v = checkSearchIntent("pure silk paithani", 1000);
  assert.equal(v.kind, "blocked");
  if (v.kind !== "blocked") throw new Error("unreachable");
  return refusalLine(v, v.alternatives, lang);
}

describe("refusalLine — refused in the language she used", () => {
  test("Marathi and Hindi are in Devanagari, and are not the same sentence", () => {
    assert.match(refusal("mr"), /मर्यादेपेक्षा/u);
    assert.match(refusal("hi"), /लिमिट से ऊपर/u);
  });

  test("English carries no Hinglish", () => {
    assert.match(refusal("en"), /over your ₹1,000 limit/);
    assert.doesNotMatch(refusal("en"), /\b(ke andar|hain|yeh)\b/);
  });

  test("every language names the limit and a real price", () => {
    for (const l of ["hi", "mr", "hinglish", "en"] as const) {
      assert.ok(refusal(l).includes("₹1,000"), l);
      assert.ok(refusal(l).includes("₹499"), l);
    }
  });

  test("the hourly limit is translated too", () => {
    const b = { rule: "rate_limit", limit: 1000, suggestion: "x" };
    assert.match(refusalLine(b, [], "en"), /Three orders/);
    assert.match(refusalLine(b, [], "mr"), /तासात/u);
  });
});
