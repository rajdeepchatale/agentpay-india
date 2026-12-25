import { DEFAULTS, checkSearchIntent } from "@/lib/guardrails/engine";
import type { GuardrailData, Product } from "@/types";

/**
 * The request the landing hero shows, and the engine's real answer to it.
 *
 * The card in the hero is not a picture of the product. It is the chat's own
 * GuardrailAlert, handed exactly what the search tool hands the chat, so the
 * landing page cannot promise a refusal the engine no longer makes. The unit
 * test beside this file fails the build if it ever stops refusing.
 *
 * Marathi on purpose: answering a buyer in her own language is half the pitch,
 * and the engine judges what she typed, not a translation of it.
 */
export const HERO_ASK = "मला शुद्ध रेशमी पैठणी दाखवा";
export const HERO_ASK_GLOSS = "show me a pure silk Paithani";

/** The chat's default budget: the limit a new buyer starts with. */
export const HERO_LIMIT = DEFAULTS.maxSpend;

export interface HeroExample {
  guardrail: GuardrailData;
  alternatives: Product[];
  /** The saree refused. Its photograph is the one in the window. */
  matched: Product;
}

export function heroExample(): HeroExample | null {
  const verdict = checkSearchIntent(HERO_ASK, HERO_LIMIT);
  if (verdict.kind !== "blocked") return null;

  /* The same fields the search tool sends the chat (src/lib/agent/tools.ts),
     so the card renders here exactly as it does there. */
  return {
    guardrail: {
      rule: verdict.rule,
      limit: verdict.limit,
      attempted: verdict.attempted,
      suggestion: verdict.suggestion,
      asked_for: verdict.matched.name,
    },
    alternatives: verdict.alternatives,
    matched: verdict.matched,
  };
}
