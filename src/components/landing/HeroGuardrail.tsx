"use client";

import { useRouter } from "next/navigation";
import { GuardrailAlert } from "@/components/chat/GuardrailAlert";
import type { GuardrailData, Product } from "@/types";

/**
 * The chat's guardrail card, on the landing page. Choosing one of its sarees
 * opens the demo: the only place that choice can lead from here.
 */
export function HeroGuardrail({
  guardrail,
  alternatives,
}: {
  guardrail: GuardrailData;
  alternatives: Product[];
}) {
  const router = useRouter();

  return (
    <GuardrailAlert
      guardrail={guardrail}
      alternatives={alternatives}
      onSelect={() => router.push("/chat")}
      headingAs="p"
    />
  );
}
