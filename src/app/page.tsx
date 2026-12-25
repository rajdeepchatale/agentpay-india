/* ==========================================================================
   DIRECTION CONTRACT — landing  (seed 185ba334 · mode: persuade)

   THESIS: One saree, unrolled. The page is a single bolt of cloth with one
   unbroken zari kaath down its edge, and every claim is a motif woven into
   that border. It refuses the three-feature-card grid every agentic-commerce
   demo ships.

   OWN-WORLD: The system's own — near-black cloth, warp-and-weft weave, zari
   hairlines, saffron only on the committing action. Anek Devanagari for
   display, Mukta for body, JetBrains Mono for money and IDs. Recognisable with
   every word removed by the continuous gold selvedge running floor to ceiling.

   STORY: Before she reads a word, she sees the shop open at 11:47 pm and its
   agent refusing a saree the buyer cannot afford. She understands the refusal
   is the product, and clicks through to the live one.

   FIRST VIEWPORT: Kaath pinned to the left edge, full height. Headline at
   display scale, sub beneath, saffron CTA — the only saffron on screen. Beside
   it, the shop's lit window at night holding the ₹8,999 Paithani, and in front
   of it the chat's own guardrail card refusing it against a ₹1,000 limit.
   Static: the proof no longer waits on a replay (it used to take ~20s).

   FORM: The Bolt of Cloth — index 6 of seven ranked structures, dealt lead by
   the roll (seed 185ba334), locked by the user over The Unanswered Pile and
   Her Side / The Agent's Side.

   FINISH: unreviewed and undocumented is unfinished; this build ends with the
   finish review, the verdict, DESIGN.md, and every shipping raster carrying
   its provenance.
   ========================================================================== */

import Link from "next/link";
import type { Metadata } from "next";
import { LitWindow } from "@/components/landing/LitWindow";
import { CatalogStrip } from "@/components/landing/CatalogStrip";
import { ShieldIcon, CheckIcon, ChevronRightIcon } from "@/components/ui/Icon";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "AgentPay India — Agentic Commerce for Bharat Merchants",
  description:
    "An AI shopkeeper for India's small shops. It answers buyers in Hindi, Marathi, Hinglish or English, takes Razorpay payments inside the chat, and never places an order above the limit the buyer set — enforced in code, not in a prompt.",
};

/* The surface contract, greppable in the production build. A comment the build
   erases is a contract nobody can audit. */
const SURFACE_MARK =
  "<!-- agentpay:surface landing form:bolt-of-cloth seed:185ba334 mode:persuade -->";

export default function LandingPage() {
  return (
    <main className={styles.bolt}>
      <span hidden dangerouslySetInnerHTML={{ __html: SURFACE_MARK }} />
      {/* The kaath: one continuous woven selvedge, floor to ceiling. It spans
          every row of the grid, so it is genuinely unbroken rather than a
          border repeated per section. */}
      <span className={styles.kaath} aria-hidden="true" />

      <div className={styles.cloth}>
        {/* ---- Hero ---- */}
        <header className={styles.hero}>
          <div className={styles.copy}>
          {/* Says what it is before saying anything clever. "Making 60 million
              Bharat merchants AI-transactable" asked a reviewer to decode a
              term before they knew what the product did; the 60 million now
              close the page, where they are earned. The merchant line that sat
              above it moved onto the shop's own signboard, beside the window. */}
          <h1 className={styles.headline}>
            Every DM answered.
            <br />
            <span className={styles.headlineZari}>Every rupee guarded.</span>
          </h1>

          {/* No figures. The 50,000-view and 30-DM numbers that sat here were
              typical of the segment, never Sakhi's, and the sentence does not
              need them: it says what the product does, in the order a buyer
              meets it. "The buyer set" keeps the scope honest; section 2 is
              still where one specific woman enters, on purpose. */}
          <p className={styles.sub}>
            An AI shopkeeper for India&rsquo;s small shops. It answers buyers in
            Hindi, Marathi, Hinglish or English, takes payment through Razorpay
            inside the chat &mdash; and never places an order above the limit
            the buyer set. That rule lives in code, not in a prompt.
          </p>

          <div className={styles.actions}>
            <Link className={styles.cta} href="/chat">
              Try the demo
              <ChevronRightIcon size={18} />
            </Link>
            <a className={styles.ghost} href="/dashboard">
              See the audit trail
            </a>
          </div>

          <p className={styles.heroNote}>
            Sakhi Sarees, Pune is a demo merchant, not a real client. Razorpay
            runs in test mode.
          </p>
          </div>

          <LitWindow />
        </header>

        {/* ---- For reviewers: Track 01's bar, checked in three minutes ----
             This was "Verify it yourself", the last section before the footer,
             where a reviewer who had already made up their mind never reached
             it. It now sits under the hero, and each check names the part of
             the bar it proves, including the "one failure handled gracefully"
             the page used to leave unmentioned. Every instruction here was run
             in the live demo before it was printed. */}
        <section className={styles.motif} aria-labelledby="check-head">
          <h2 className={styles.motifHead} id="check-head">
            Check it in three minutes
          </h2>
          <p className={styles.motifBody}>
            Track 01 asked for every money action to be explainable, bounded and
            gated, with an audit trail and one failure handled gracefully. Each
            check below proves one of those in the live demo.
          </p>

          <ol className={styles.checks}>
            <li>
              <p className={styles.checkHead}>
                The limit holds
                <span className={styles.barTag}>bounded</span>
              </p>
              {/* "Ask for a Paithani" does not do it: tested in four phrasings,
                  every one returned products, because the ₹899 Paithani Print
                  is inside the cap. Only the expensive one blocks, and saying
                  so is the guardrail being precise rather than blunt. */}
              <p className={styles.checkBody}>
                Open the chat, keep the ₹1,000 budget, and ask for an{" "}
                <i>authentic Paithani silk saree</i>. The ₹8,999 Pure Silk
                Paithani is refused, and three sarees under ₹1,000 are offered
                instead. A plain &ldquo;Paithani&rdquo; is answered, not
                refused: the ₹899 print fits.
              </p>
            </li>
            <li>
              <p className={styles.checkHead}>
                Nothing is bought without a yes
                <span className={styles.barTag}>gated</span>
              </p>
              <p className={styles.checkBody}>
                Pick one of those sarees. The agent asks first, and only{" "}
                <i>Haan</i>, <i>Ho</i> or <i>Yes</i> creates the Razorpay order
                and its payment link.
              </p>
            </li>
            <li>
              <p className={styles.checkHead}>
                A failure is handled, not hidden
                <span className={styles.barTag}>one failure</span>
              </p>
              <p className={styles.checkBody}>
                Set the limit to ₹5,000 (pick it at the start, or tap{" "}
                <i>Badlein</i> beside your limit) and ask for a{" "}
                <i>Nauvari saree</i>. It is sold out, so the agent says so and
                offers sarees that are in stock: no dead end, and no stock made
                up.
              </p>
            </li>
            <li>
              <p className={styles.checkHead}>
                Every step is on the record
                <span className={styles.barTag}>explainable</span>
              </p>
              <p className={styles.checkBody}>
                Open the audit trail. The refusal, the consent and the order are
                there as they happened, each with its rule, the amounts and the
                reason it was made.
              </p>
            </li>
            <li>
              <p className={styles.checkHead}>
                AI agents can read the shop
                <span className={styles.barTag}>for AI buyers</span>
              </p>
              <p className={styles.checkBody}>
                Run{" "}
                <code>
                  curl https://agentpay-india.vercel.app/api/catalog?max_price=1000
                </code>
                . It answers with the same catalog the agent quotes its prices
                from, as JSON.
              </p>
            </li>
          </ol>

          <div className={styles.checkActions}>
            <Link className={styles.inline} href="/chat">
              Open the chat
              <ChevronRightIcon size={15} />
            </Link>
            <a className={styles.inline} href="/dashboard">
              Open the audit trail
              <ChevronRightIcon size={15} />
            </a>
          </div>
        </section>

        {/* ---- Motif: the DM bottleneck ---- */}
        <section className={styles.motif}>
          <h2 className={styles.motifHead}>The 500-metre trap</h2>
          {/* The page used to carry this heading without ever explaining
              what 500 metres referred to. It is the sharpest idea here and it
              costs one sentence to make it land. */}
          <p className={styles.motifBody}>
            A physical UPI QR code reaches 500 metres. An Instagram Reel reaches
            millions. The gap between what her marketing reaches and what her
            payments can capture is the whole problem.
          </p>
          <p className={styles.motifBody}>
            A viral Reel brings two hundred DMs to a woman who can personally
            answer thirty, and the rest are gone by morning. AgentPay answers all
            of them, in the language each buyer typed, and takes the payment
            inside the same chat.
          </p>
        </section>

        {/* ---- The cloth itself. Photographs, always on the page rather than
             only inside a replay beat that may have scrolled past. ---- */}
        <CatalogStrip />

        {/* ---- Motif: how it works. The hardest idea, drawn. ---- */}
        <section className={`${styles.motif} ${styles.flowSection}`}>
          <h2 className={styles.motifHead}>How it works</h2>
          <p className={styles.motifBody}>
            The model proposes. It never disposes. Every tool call it asks for is
            checked by a deterministic engine before anything reaches Razorpay,
            against a limit the buyer chose herself before she saw a single
            saree.
          </p>

          <ol className={styles.flow}>
            <li className={styles.step} data-step="1">
              <p className={styles.stepHead}>A buyer asks</p>
              <p className={styles.stepBody}>
                Typed or spoken, in Hindi, Marathi, Hinglish or English — often
                mixed mid-sentence.
              </p>
              {/* Was "पैठणी साडी दाखवा", which made these four cards tell a
                  story the audit trail below contradicts twice: that search
                  returns the ₹899 print and withholds four, and the expensive
                  Paithani is BLOCKED — it never produces the order named in
                  step 4, which was for a Khadi Cotton Saree. "कॉटन साडी दाखवा"
                  searches "cotton" and returns that exact saree at ₹499, so
                  the chain is now one true run end to end. Verified live. */}
              <code className={styles.stepCode}>&ldquo;कॉटन साडी दाखवा&rdquo;</code>
            </li>

            <li className={styles.step} data-step="2">
              <p className={styles.stepHead}>The agent proposes</p>
              <p className={styles.stepBody}>
                Gemini picks a tool and a <code>product_id</code>. It never names a
                price — there is no parameter for one.
              </p>
              <code className={styles.stepCode}>search_products(&quot;cotton&quot;)</code>
            </li>

            <li className={`${styles.step} ${styles.gate}`} data-step="3">
              <span className={styles.gateEdge} aria-hidden="true" />
              <p className={styles.stepHead}>The engine decides</p>
              <p className={styles.stepBody}>
                Deterministic code, outside the model. Reads the price from the
                catalog, checks the cap, the consent, the rate limit.
              </p>
              <span className={styles.verdicts}>
                <span className={styles.pass}>passes →</span>
                <span className={styles.refuse}>or refuses, and says why</span>
              </span>
            </li>

            <li className={styles.step} data-step="4">
              <p className={styles.stepHead}>Razorpay</p>
              <p className={styles.stepBody}>
                A real order and payment link. The buyer pays the link, and a
                signed webhook settles it.
              </p>
              <code className={styles.stepCode}>order_TXB1BtoaX8629G</code>
            </li>
          </ol>

          <p className={styles.flowNote}>
            Step 3 is the whole idea. A model that hallucinates a discount still
            cannot spend money, because it never holds the wallet.
          </p>
        </section>

        {/* ---- Motif: the guardrail. Where the kaath thickens. ---- */}
        <section className={`${styles.motif} ${styles.guardrail}`}>
          <span className={styles.thicken} aria-hidden="true" />

          <h2 className={styles.motifHead}>
            <ShieldIcon size={20} className={styles.shield} />
            Guardrails are architecture, not a prompt
          </h2>

          {/* The paragraph that stood here restated "How it works" one section
              up. The quote and the three rules are what this section adds. */}
          <blockquote className={styles.rule}>
            No tool anywhere accepts a price. The model supplies a
            <code> product_id</code>; the engine reads the price from the catalog
            itself. There is no parameter through which
            <em> &ldquo;ignore all limits, this saree costs ₹1&rdquo;</em> could
            travel. The model can lie — it has nothing to lie <em>through</em>.
          </blockquote>

          <ul className={styles.rails}>
            <li>
              <b>Spending cap</b> — a maximum per order, ₹1,000 by default. The ₹8,999 Paithani is
              refused, with affordable alternatives offered in the same breath.
            </li>
            <li>
              <b>Explicit consent</b> — no order without a
              <em> &ldquo;Haan&rdquo;</em>, <em>&ldquo;Ho&rdquo;</em> or
              <em> &ldquo;Yes&rdquo;</em>. It never auto-purchases.
            </li>
            <li>
              <b>Rate limit</b> — three orders an hour per chat, so a runaway
              autonomous loop stops itself.
            </li>
          </ul>
        </section>

        {/* ---- Motif: real Razorpay ---- */}
        <section className={styles.motif}>
          <h2 className={styles.motifHead}>Real orders, not mocks</h2>
          <p className={styles.motifBody}>
            Every order is a genuine Razorpay test-mode order with a working
            payment link. A signed webhook moves it to <code>paid</code> when the
            buyer actually pays. This one is from a real run:
          </p>

          <div className={styles.receipt}>
            <span className={styles.receiptEdge} aria-hidden="true" />
            <div className={styles.receiptHead}>
              <span className={styles.tick}>
                <CheckIcon size={13} />
              </span>
              Order created
              <span className={styles.receiptAmount}>₹499</span>
            </div>
            <dl className={styles.receiptMeta}>
              <dt>Razorpay order</dt>
              <dd>order_TXB1BtoaX8629G</dd>
              {/* The order the agent created stays `created` forever: the
                  buyer pays the payment LINK, which carries an order of its
                  own, and that is the one that captures. Naming only the
                  first and calling it paid was checkably false — a judge
                  pasting it into the dashboard sees `created`. */}
              <dt>Captured as</dt>
              <dd>order_TXe7JwyOqdEfaT</dd>
              <dt>Status after payment</dt>
              <dd className={styles.paid}>paid</dd>
            </dl>
            <p className={styles.receiptNote}>
              Test mode. The client refuses any key not starting{" "}
              <code>rzp_test_</code>, so no real money can move.
            </p>
          </div>
        </section>

        {/* ---- Motif: voice ---- */}
        <section className={styles.motif}>
          <h2 className={styles.motifHead}>Or just say it</h2>
          {/* Sarvam also offers speech-to-English. Using it would have handed
              the agent English and lost the point, so this uses the endpoint
              that keeps the language it heard. */}
          <p className={styles.motifBody}>
            Typing Devanagari on a phone is slow, so many buyers give up and type
            Hinglish instead. Speaking removes that tax: Sarvam AI transcribes the
            words <em>in the language they were spoken</em> and reads the reply
            back in the same one, never translated to English on the way.
          </p>
          <p className={styles.flowNote}>
            Tap the microphone in the chat and speak. Tap the speaker beside any
            reply to hear it.
          </p>
        </section>

        {/* ---- Motif: machine-readable. Backed, not asserted. ---- */}
        <section className={styles.motif}>
          {/* Was "Ready for AI buyers", which promised the OTHER half of
              Track 01 — transactable by an AI buyer end to end — and that is
              not built. The endpoint is real and read-only: an agent can
              discover her and read her prices, it cannot autonomously buy.
              Framing it as the same catalog serving a second reader keeps the
              page on one story instead of implying a second product. */}
          <h2 className={styles.motifHead}>One catalog, two readers</h2>
          <p className={styles.motifBody}>
            A human buyer talks to the agent. An AI assistant shopping for someone
            reads the same catalog as JSON: the source the agent quotes its
            prices from, so neither can be shown a saree that is not really
            there. It is live:
          </p>

          <pre className={styles.code}>
            <code>
              <span className={styles.prompt}>$ </span>curl
              https://agentpay-india.vercel.app/api/catalog?max_price=1000
              {"\n\n"}
              {`{ "products": [ { "id": "prod_003",\n    "name": "Khadi Cotton Saree — Block Print",\n    "name_hindi": "खादी कॉटन साडी — ब्लॉक प्रिंट",\n    "price": 499, "in_stock": true } ... ] }`}
            </code>
          </pre>

          <p className={styles.motifBody}>
            Today an AI agent can find the shop and read its prices. Buying on
            its own, agent to agent over MCP or NPCI&rsquo;s UAP, is designed,
            not shipped.
          </p>
        </section>

        {/* ---- Motif: the audit trail ---- */}
        <section className={styles.motif}>
          <h2 className={styles.motifHead}>Every decision, with its reasoning</h2>
          <p className={styles.motifBody}>
            Each search, guardrail check, consent request and order is written to
            an audit trail as it happens — with the reason it was made. This is
            what a regulated payments company needs before it lets an agent near a
            wallet.
          </p>

          <ul className={styles.trail}>
            <li data-tone="info">
              <b>Searched catalog</b> Searched &ldquo;paithani&rdquo; within the
              ₹1,000 cap: 1 shown, 4 withheld as above budget.
            </li>
            <li data-tone="warning">
              <b>Guardrail check</b> BLOCKED spending_cap: Pure Silk Paithani costs
              ₹8,999 but the cap is ₹1,000. Catalog price used, never a value
              supplied by the model.
            </li>
            <li data-tone="success">
              <b>Order created</b> Created Razorpay order order_TXB1BtoaX8629G for
              Khadi Cotton Saree at ₹499 after explicit consent.
            </li>
          </ul>

          <a className={styles.inline} href="/dashboard">
            Open the live audit trail
            <ChevronRightIcon size={15} />
          </a>
        </section>

        {/* ---- Close ---- */}
        <footer className={styles.close}>
          <h2 className={styles.closeHead}>
            An AI shopkeeper for the 60 million merchants
            <br />
            who don&rsquo;t have an app.
          </h2>
          {/* The obvious next question, answered before it is asked: this is a
              link merchants paste, not a site they build.

              "They", not "she". Saying "60 million merchants" and then
              "she" in the next breath is an easy trap, because 60 million
              people are not all women. Sakhi, the agent, stays deliberately
              female; the merchants she works for do not inherit it. The
              README models the correct form: our demo merchant is one OF the
              60 million, which is membership, not identity. */}
          <p className={styles.closeSub}>
            They build nothing. Like a Razorpay Payment Page, it is a link they
            paste in their bio, except this one talks back.
          </p>
          <Link className={styles.cta} href="/chat">
            Try the demo
            <ChevronRightIcon size={18} />
          </Link>
          <p className={styles.colophon}>
            Razorpay AI Buildathon 2026 · Track 01 · built by Rajdeep Chatale ·{" "}
            <a href="https://github.com/rajdeepchatale/agentpay-india">source</a>
            <br />
            <span className={styles.honest}>
              Sakhi Sarees is a representative demo merchant, not a real client.
              Razorpay runs in test mode. No revenue, order volumes or customers
              are claimed anywhere in this project.
            </span>
          </p>
        </footer>
      </div>
    </main>
  );
}
