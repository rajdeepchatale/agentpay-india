import Image from "next/image";
import { HeroGuardrail } from "./HeroGuardrail";
import { heroExample, HERO_ASK, HERO_ASK_GLOSS } from "./hero-example";
import styles from "./LitWindow.module.css";

/**
 * The hero's proof: Sakhi Sarees at 11:47 pm, lit and open while the street is
 * shut, and its agent refusing a saree the buyer cannot afford. All of it is
 * visible at once, with nothing to wait for.
 *
 * The window holds the saree being refused, taken from the engine's verdict
 * rather than chosen here, so the photograph and the card cannot disagree.
 */
export function LitWindow() {
  const example = heroExample();
  /* The unit test fails the build before this can happen; a hero without its
     proof is still a hero, so it degrades to the copy alone. */
  if (!example) return null;

  const { guardrail, alternatives, matched } = example;

  return (
    <figure className={styles.scene}>
      <span className={styles.spill} aria-hidden="true" />

      <div className={styles.sign}>
        <p className={styles.shop}>
          Sakhi Sarees
          <span className={styles.shopSub}>
            {/* The chat header's own Devanagari for the shop: a Pune shop,
                named in Marathi. */}
            <span lang="mr">सखी साड्या</span> · Pune
          </span>
        </p>
        <p className={styles.open}>
          <span className={styles.openDot} aria-hidden="true" />
          Open · 11:47 pm
        </p>
      </div>

      {matched.image_url && (
        <div className={styles.window}>
          <Image
            className={styles.photo}
            src={matched.image_url}
            alt={`A model wearing the ${matched.name}`}
            fill
            sizes="(min-width: 1200px) 400px, (min-width: 620px) 340px, 240px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      )}
      <span className={styles.sill} aria-hidden="true" />

      <div
        className={styles.card}
        role="group"
        aria-label="Example: the demo agent refusing a saree over the buyer's limit"
      >
        <p className={styles.cardHead}>
          <span className={styles.cardDot} aria-hidden="true" />
          Sakhi · AI assistant
          <span className={styles.cardTime}>11:47 pm</span>
        </p>
        <p className={styles.ask} lang="mr">
          {HERO_ASK}
        </p>
        <p className={styles.gloss}>Marathi: &ldquo;{HERO_ASK_GLOSS}&rdquo;</p>
        <HeroGuardrail guardrail={guardrail} alternatives={alternatives} />
      </div>

      <figcaption className={styles.caption}>
        Not a mock-up: this is the chat&rsquo;s own guardrail card, showing the
        engine&rsquo;s real verdict on that request.
      </figcaption>
    </figure>
  );
}
