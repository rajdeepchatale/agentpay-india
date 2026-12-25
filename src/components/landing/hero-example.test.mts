import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { heroExample, HERO_LIMIT } from "./hero-example.ts";

/* The landing hero prints this card as the product's own behaviour. If the
   engine stopped refusing this request, the first thing a reviewer sees would
   be something the chat no longer does. */

describe("the landing hero's example", () => {
  test("is refused by the real engine, on the spending cap", () => {
    const ex = heroExample();
    assert.ok(ex, "the engine must refuse the hero's request");
    assert.equal(ex.guardrail.rule, "spending_cap");
    assert.equal(ex.guardrail.limit, 1000);
    assert.equal(ex.guardrail.limit, HERO_LIMIT);
  });

  test("names the saree in the window, at its catalog price", () => {
    const ex = heroExample();
    assert.equal(ex?.guardrail.asked_for, "Pure Silk Paithani — Peacock Pallu");
    assert.equal(ex?.guardrail.attempted, 8999);
  });

  test("has a photograph for the window", () => {
    const url = heroExample()?.matched.image_url;
    assert.ok(url, "the refused saree needs a photo");
    assert.ok(existsSync(join("public", url)), `${url} must exist in public/`);
  });

  test("offers three in-stock sarees inside the limit", () => {
    const alts = heroExample()?.alternatives ?? [];
    assert.equal(alts.length, 3);
    for (const p of alts) {
      assert.ok(p.in_stock, `${p.name} must be in stock`);
      assert.ok(p.price <= HERO_LIMIT, `${p.name} must fit the limit`);
    }
  });
});
