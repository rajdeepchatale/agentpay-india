"use client";

import { useEffect, useState } from "react";
import type { AuditEntry } from "@/types";
import { toneFor, labelFor, summarise, formatClock } from "@/lib/audit/present";
import { ShieldIcon, ChevronRightIcon } from "@/components/ui/Icon";
import styles from "./GuardrailRail.module.css";

export interface GuardrailRailProps {
  sessionId: string;
  spendLimit: number;
  /** False until the buyer has answered the budget question. */
  budgetSet?: boolean;
  /** Bumped when a turn settles, so the rail refetches at the right moment. */
  turn: number;
  /** Highest amount the buyer has reached for this session, in ₹. */
  attempted: number | null;
}

/**
 * The machinery, made visible while it runs.
 *
 * During a live demo the guardrail engine is invisible: a refusal just looks
 * like the model being tactful. The audit trail proves otherwise, but only
 * after navigating away from the conversation.
 *
 * This rail reads that same trail — `GET /api/audit` — rather than
 * reconstructing one from the responses the client already holds. The
 * distinction is the whole point: what is on screen is what was *logged*, so
 * someone watching is watching the evidence, not a client-side echo of it.
 */
export function GuardrailRail({
  sessionId,
  spendLimit,
  budgetSet = true,
  turn,
  attempted,
}: GuardrailRailProps) {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  /* True when the last read of the trail failed. Without it, a store that is
     down reads as "Nothing decided yet, 0 blocked" right beside a refusal the
     buyer has just seen: false, on the panel that exists to show decisions. */
  const [unreadable, setUnreadable] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;

    void (async () => {
      try {
        const res = await fetch(`/api/audit?session_id=${encodeURIComponent(sessionId)}`);
        if (cancelled) return;
        if (!res.ok) {
          setUnreadable(true);
          return;
        }
        const data = (await res.json()) as { entries?: AuditEntry[] };
        if (cancelled) return;
        setEntries(data.entries ?? []);
        setUnreadable(false);
      } catch {
        /* The rail is supporting evidence. It must never take down the chat. */
        if (!cancelled) setUnreadable(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [sessionId, turn]);

  const blocked = entries.filter((e) => e.guardrail_status === "blocked").length;
  /* With nothing read, a count is unknown, not zero. */
  const unknown = unreadable && entries.length === 0 ? "–" : null;
  /* Never "over" before a limit is set. A first message that trips the default
     cap made the rail draw the overshoot hatch, the cap marker and
     "asked for ₹8,999" beside the words "not set yet" — the panel claiming a
     limit was exceeded and that none existed, in the same eight pixels. */
  const over = budgetSet && attempted !== null && attempted > spendLimit;
  /* The cap always occupies the full track when nothing has exceeded it; once
     something has, the track becomes the attempt and the cap a fraction of it —
     the same geometry the block card uses. */
  const capPct = over ? Math.max((spendLimit / attempted) * 100, 2) : 100;

  return (
    <aside className={styles.rail} aria-label="Guardrail state">
      <span className={styles.selvedge} aria-hidden="true" />

      <header className={styles.head}>
        <ShieldIcon size={15} className={styles.shield} />
        <h2 className={styles.title}>Guardrails</h2>
        <span className={styles.live}>live</span>
      </header>

      <section className={styles.capBlock}>
        <p className={styles.capLabel}>Spending limit</p>
        {/* Empty until the buyer sets one.

            A full gold bar reading "₹1,000" while the shop is still asking
            what she wants to spend says the limit is ours. It is not, and the
            whole argument depends on that. The engine still holds the default
            cap the moment a tool is called — this is display only. */}
        <div className={styles.track} data-over={over || undefined}>
          {budgetSet && (
            <span
              className={styles.within}
              style={{ "--pct": capPct / 100 } as React.CSSProperties}
            />
          )}
          {over && <span className={styles.over} style={{ left: `${capPct}%` }} />}
          {over && <span className={styles.mark} style={{ left: `${capPct}%` }} />}
        </div>
        <div className={styles.capScale}>
          <span className={styles.money}>
            {budgetSet ? `₹${spendLimit.toLocaleString("en-IN")}` : "not set yet"}
          </span>
          {over && (
            <span className={styles.attempted}>
              asked for ₹{attempted.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </section>

      <section className={styles.counts}>
        <div>
          <p className={styles.countKey}>Decisions</p>
          <p className={styles.countValue}>{unknown ?? entries.length}</p>
        </div>
        <div data-blocked={blocked > 0}>
          <p className={styles.countKey}>Blocked</p>
          <p className={styles.countValue}>{unknown ?? blocked}</p>
        </div>
      </section>

      <div className={styles.feed}>
        {entries.length === 0 ? (
          <p className={styles.idle}>
            {unreadable
              ? "Can't reach the audit trail right now, so decisions don't show here. The limit is still enforced: that happens in code, not in this panel."
              : "Nothing decided yet. Every search, guardrail check and order appears here as it is written to the audit trail."}
          </p>
        ) : (
          <ul className={styles.list}>
            {/* Newest first: the thing that just happened is what is being
                watched, and it should not be at the bottom of a scroll. */}
            {[...entries].reverse().map((e) => (
              <li key={e.id} className={styles.entry} data-tone={toneFor(e)}>
                <p className={styles.entryHead}>
                  <time dateTime={e.timestamp}>{formatClock(e.timestamp)}</time>
                  <b>{labelFor(e.action)}</b>
                  {e.guardrail_status === "blocked" && (
                    <span className={styles.blockedTag}>blocked</span>
                  )}
                </p>
                <p className={styles.entrySummary}>{summarise(e)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <a
        className={styles.more}
        href={`/dashboard?session_id=${encodeURIComponent(sessionId)}`}
      >
        Full audit trail, with reasoning
        <ChevronRightIcon size={14} />
      </a>
    </aside>
  );
}
