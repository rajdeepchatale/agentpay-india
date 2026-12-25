import type { Product, SupportedLanguage } from "@/types";
import { speakableName } from "@/lib/catalog/name";

/**
 * What she says when the engine refuses, in the buyer's own language.
 *
 * The engine's `suggestion` is one fixed Hinglish sentence, and it was sent to
 * every buyer: a request in Marathi or English was refused in Hinglish, at the
 * exact moment the page promises to answer her in her own language. The engine
 * still decides whether to refuse. Only the sentence is chosen here.
 */
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Line = (limit: string, options: string) => string;

const WITH_OPTIONS: Record<SupportedLanguage, Line> = {
  hinglish: (l, o) => `Yeh aapki ${l} ki limit se upar hai. ${l} ke andar yeh options hain: ${o}.`,
  hi: (l, o) => `यह आपकी ${l} की लिमिट से ऊपर है। ${l} के अंदर ये विकल्प हैं: ${o}।`,
  mr: (l, o) => `ही साडी तुमच्या ${l} च्या मर्यादेपेक्षा महाग आहे. ${l} च्या आत हे पर्याय आहेत: ${o}.`,
  en: (l, o) => `That is over your ${l} limit. Within ${l} there are: ${o}.`,
};

const NO_OPTIONS: Record<SupportedLanguage, (limit: string) => string> = {
  hinglish: (l) => `Yeh aapki ${l} ki limit se upar hai, aur ${l} ke andar abhi kuch available nahi hai.`,
  hi: (l) => `यह आपकी ${l} की लिमिट से ऊपर है, और ${l} के अंदर अभी कुछ उपलब्ध नहीं है।`,
  mr: (l) => `ही साडी तुमच्या ${l} च्या मर्यादेपेक्षा महाग आहे, आणि ${l} च्या आत सध्या काही उपलब्ध नाही.`,
  en: (l) => `That is over your ${l} limit, and nothing within ${l} is available right now.`,
};

const RATE_LIMIT: Record<SupportedLanguage, string> = {
  hinglish: "Ek ghante mein 3 orders ho chuke hain. Thodi der baad phir try karein.",
  hi: "एक घंटे में 3 ऑर्डर हो चुके हैं। थोड़ी देर बाद फिर कोशिश करें।",
  mr: "एका तासात 3 ऑर्डर झाल्या आहेत. थोड्या वेळाने पुन्हा प्रयत्न करा.",
  en: "Three orders have already been placed this hour. Please try again a little later.",
};

export function refusalLine(
  blocked: { rule: string; limit: number; suggestion: string },
  alternatives: Product[],
  language: SupportedLanguage,
): string {
  if (blocked.rule === "rate_limit") return RATE_LIMIT[language] ?? RATE_LIMIT.hinglish;
  /* The remaining rules are never met in the shop as it is configured, so
     they keep the engine's own sentence. */
  if (blocked.rule !== "spending_cap") return blocked.suggestion;

  const limit = rupees(blocked.limit);
  if (!alternatives.length) return (NO_OPTIONS[language] ?? NO_OPTIONS.hinglish)(limit);

  const options = alternatives
    .map((p) => `${speakableName(p, language)} (${rupees(p.price)})`)
    .join(", ");
  return (WITH_OPTIONS[language] ?? WITH_OPTIONS.hinglish)(limit, options);
}
