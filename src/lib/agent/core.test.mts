import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { runAgent } from "./core.ts";

/* The whole loop, with only the model's HTTP call replaced. */

const realFetch = globalThis.fetch;
const realKey = process.env.GEMINI_API_KEY;
let calls = 0;

function modelSearches(query: string) {
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response(
      JSON.stringify({
        candidates: [
          {
            content: {
              parts: [{ functionCall: { name: "search_products", args: { query } } }],
            },
          },
        ],
      }),
      { status: 200 },
    );
  }) as typeof fetch;
}

beforeEach(() => {
  calls = 0;
  process.env.GEMINI_API_KEY = "test";
});
afterEach(() => {
  globalThis.fetch = realFetch;
  if (realKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = realKey;
});

describe("runAgent — a refusal", () => {
  test("answers a Marathi buyer in Marathi, after one model call", async () => {
    modelSearches("pure silk paithani");
    const r = await runAgent({
      message: "मला शुद्ध रेशमी पैठणी दाखवा",
      sessionId: "core-mr",
      maxSpend: 1000,
    });
    assert.equal(r.type, "guardrail_blocked");
    assert.equal(r.language, "mr");
    assert.match(r.content, /मर्यादेपेक्षा/u);
    assert.equal(r.data?.guardrail?.asked_for, "Pure Silk Paithani — Peacock Pallu");
    assert.equal(calls, 1);
  });

  test("answers an English buyer in English", async () => {
    modelSearches("pure silk paithani");
    const r = await runAgent({
      message: "authentic Paithani silk saree",
      sessionId: "core-en",
      maxSpend: 1000,
    });
    assert.match(r.content, /over your ₹1,000 limit/);
  });
});
