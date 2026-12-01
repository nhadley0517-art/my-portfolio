"use client";

import { Fragment } from "react";
import { Fit } from "@/components/case/kit";
import { useLoop } from "@/components/case/useLoop";

/* No. 2's diagrams, drawn in the case study's own type and palette and
 * animated as short loops (see useLoop). Each tells one story in a few
 * beats, holds the finished picture long enough to read, then resets.
 *
 * Every diagram has two drawings: a wide one, and a narrow one for phones
 * that rearranges the same pieces (rows become stacks) instead of shrinking
 * the wide one until its text can't be read. Fit picks one by the room
 * available. Pieces are placed with left/top, so the only transforms are
 * the ones the loop animates. At rest every piece is visible: that's the
 * frame reduced motion sees. */

const at = (v: number) => ({ "data-at": v.toFixed(3) });
const N = 340; // narrow design width

/* ---------- 1. The baseline that never exists ---------- */

function BaselineArt({ n }: { n: boolean }) {
  const ref = useLoop<HTMLDivElement>(7.5);
  const W = n ? N : 760;
  const H = n ? 200 : 210;
  const x = (i: number) => (n ? 16 + i * 10.4 : 40 + i * 22);
  const dot = n ? 8 : 14;
  const row = n ? 84 : 112;
  return (
    <div ref={ref} className={`dg dg-card${n ? " is-narrow" : ""}`} style={{ width: W, height: H }}>
      <p className="dg-k" style={{ left: n ? 16 : 40, top: n ? 18 : 30 }}>One month</p>
      <p className={`dg-flag${n ? " is-flip" : ""}`} style={n ? { right: W - (x(20) + dot), top: 52 } : { left: x(20) - 9, top: 62 }} {...at(0.24)}>
        <span className="dg-pin" /> Something feels off
      </p>
      {Array.from({ length: 30 }, (_, i) => (
        <i
          key={i}
          className={`dg-day${i < 20 ? " is-empty" : " is-logged"}`}
          style={{ left: x(i), top: row, width: dot, height: dot }}
          {...at(i < 20 ? 0.02 + i * 0.006 : 0.32 + (i - 20) * 0.012)}
          data-fx={i < 20 ? "fade" : "pop"}
        />
      ))}
      <span className="dg-bracket is-clay" style={{ left: x(0), top: row + dot + 14, width: x(19) - x(0) + dot }} {...at(0.5)} data-fx="grow-x" />
      <p className="dg-note is-clay" style={{ left: x(0), top: row + dot + 28, width: n ? 190 : 400 }} {...at(0.54)}>
        Never written down. The only stretch worth comparing to.
      </p>
      <span className="dg-bracket" style={{ left: x(20), top: row + dot + 14, width: x(29) - x(20) + dot }} {...at(0.62)} data-fx="grow-x" />
      <p className="dg-note" style={{ left: x(20), top: row + dot + 28, width: n ? 110 : 220 }} {...at(0.66)}>
        Logging everything, too late.
      </p>
    </div>
  );
}

export function Baseline() {
  return (
    <Fit width={760} height={210} narrow={{ width: N, height: 200 }}>
      {(n) => <BaselineArt key={String(n)} n={n} />}
    </Fit>
  );
}

/* ---------- 2. Where the data lives (ambient loop) ---------- */

function DataMapArt({ n }: { n: boolean }) {
  const phone = (
    <div className="dg-card dg-stack" style={{ left: 0, top: n ? 24 : 36, width: n ? N : 300 }}>
      <p className="dg-h">No. 2</p>
      <p className="dg-row is-accent">Your account</p>
      <p className="dg-row">Your logs</p>
      <p className="dg-row">Streaks and insights</p>
      <p className="dg-row">Doctor report</p>
      <p className="dg-foot">Stored on the phone</p>
    </div>
  );
  const server = (top: number, left: number, width: number, gap: number) => (
    <>
      <div className="dg-card dg-stack" style={{ left, top, width }}>
        <p className="dg-h">Account and session</p>
        <p className="dg-sub">Email, password, Apple sign in</p>
      </div>
      <div className="dg-ghost dg-stack" style={{ left, top: top + gap, width }}>
        <p className="dg-h is-muted">Logs table</p>
        <p className="dg-sub is-muted">Built, with row-level security. Nothing writes to it yet.</p>
      </div>
    </>
  );
  if (n) {
    return (
      <div className="dg is-narrow" style={{ width: N, height: 530 }}>
        <p className="dg-k" style={{ left: 0, top: 0 }}>On your phone</p>
        {phone}
        <span className="dg-wire is-v" style={{ left: 40, top: 256, height: 60 }} />
        <span className="dg-traveler is-v" style={{ left: 36, top: 256 }} />
        <p className="dg-pill" style={{ left: 58, top: 274 }}>sign in only</p>
        <p className="dg-k" style={{ left: 0, top: 326 }}>On a server</p>
        {server(350, 0, N, 84)}
      </div>
    );
  }
  return (
    <div className="dg" style={{ width: 760, height: 340 }}>
      <p className="dg-k" style={{ left: 0, top: 0 }}>On your phone</p>
      <p className="dg-k" style={{ left: 440, top: 0 }}>On a server</p>
      <span className="dg-divider" style={{ left: 400, top: 0, height: 340 }} />
      {phone}
      <span className="dg-wire" style={{ left: 300, top: 101, width: 140 }} />
      <span className="dg-traveler" style={{ left: 300, top: 97 }} />
      <p className="dg-pill" style={{ left: 330, top: 72 }}>sign in only</p>
      {server(72, 440, 320, 118)}
    </div>
  );
}

export function DataMap() {
  return (
    <Fit width={760} height={340} narrow={{ width: N, height: 530 }}>
      {(n) => <DataMapArt key={String(n)} n={n} />}
    </Fit>
  );
}

/* ---------- 3. What a question implied ---------- */

type Gap = { badge: string; asked: string; question: string; heard: string; meaning: string; sub: string; tone: "clay" | "green"; t: number };

function GapRow({ top, g, n }: { top: number; g: Gap; n: boolean }) {
  const cardW = n ? N : 300;
  const tintLeft = n ? 0 : 440;
  const tintTop = n ? top + 148 : top;
  return (
    <>
      <p className={`dg-badge is-${g.tone}`} style={{ left: 0, top: n ? top : top - 30 }} {...at(g.t)} data-fx="fade">
        {g.badge}
      </p>
      <div className="dg-card dg-stack" style={{ left: 0, top: n ? top + 30 : top, width: cardW }} {...at(g.t)}>
        <p className="dg-k is-inline">{g.asked}</p>
        <p className="dg-h">{g.question}</p>
      </div>
      {n ? (
        <>
          <span className="dg-wire is-v is-arrow-down" style={{ left: 28, top: top + 104, height: 34 }} {...at(g.t + 0.08)} data-fx="grow-y" />
          <p className="dg-tag" style={{ left: 42, top: top + 112 }} {...at(g.t + 0.08)} data-fx="fade">
            reads as
          </p>
        </>
      ) : (
        <>
          <span className="dg-wire is-arrow" style={{ left: 316, top: top + 38, width: 108 }} {...at(g.t + 0.08)} data-fx="grow-x" />
          <p className="dg-tag" style={{ left: 330, top: top + 14 }} {...at(g.t + 0.08)} data-fx="fade">
            reads as
          </p>
        </>
      )}
      <div className={`dg-tint is-${g.tone} dg-stack`} style={{ left: tintLeft, top: tintTop, width: n ? N : 320 }} {...at(g.t + 0.16)}>
        <p className="dg-k is-inline">{g.heard}</p>
        <p className="dg-h">{g.meaning}</p>
        <p className="dg-sub">{g.sub}</p>
      </div>
    </>
  );
}

const GAPS: Gap[] = [
  { badge: "Before", asked: "We asked", question: "What does your diet look like?", heard: "They heard", meaning: "So it tracks my food too.", sub: "Uninstalled, feeling misled.", tone: "clay", t: 0.04 },
  { badge: "After", asked: "We ask", question: "What brings you here?", heard: "They hear", meaning: "Gut tracking, and that's it.", sub: "Nothing implied that isn't there.", tone: "green", t: 0.42 },
];

function OnboardingGapArt({ n }: { n: boolean }) {
  const ref = useLoop<HTMLDivElement>(9, 0.92);
  return (
    <div ref={ref} className={`dg${n ? " is-narrow" : ""}`} style={{ width: n ? N : 760, height: n ? 520 : 330 }}>
      <GapRow top={n ? 0 : 30} g={GAPS[0]} n={n} />
      <GapRow top={n ? 272 : 210} g={GAPS[1]} n={n} />
    </div>
  );
}

export function OnboardingGap() {
  return (
    <Fit width={760} height={330} narrow={{ width: N, height: 520 }}>
      {(n) => <OnboardingGapArt key={String(n)} n={n} />}
    </Fit>
  );
}

/* ---------- 4. Four steps, or one tap ---------- */

function Screen({ left, top, label, on, off, n }: { left: number; top: number; label: string; on: number; off: number; n: boolean }) {
  const w = n ? 52 : 72;
  const h = n ? 70 : 96;
  return (
    <>
      <div className={`dg-screen${n ? " is-sm" : ""}`} style={{ left, top }}>
        <i />
        <i className="is-short" />
        <b />
      </div>
      <span className="dg-ring" style={{ left: left - 5, top: top - 5, width: w + 10, height: h + 10, borderRadius: n ? 13 : 16 }} {...at(on)} data-out={off.toFixed(3)} data-fx="pop" />
      <p className="dg-cap" style={{ left: left - (n ? 8 : 16), top: top + h + 8, width: w + (n ? 16 : 32) }}>
        {label}
      </p>
    </>
  );
}

function Saved({ left, top, t, n }: { left: number; top: number; t: number; n: boolean }) {
  const s = n ? 32 : 40;
  return (
    <>
      <span className="dg-check" style={{ left, top, width: s, height: s }} {...at(t)} data-fx="pop">
        <svg viewBox="0 0 16 16" aria-hidden>
          <path d="M4 8.4 6.8 11 12 5.2" />
        </svg>
      </span>
      <p className="dg-cap" style={{ left: left - (n ? 14 : 30), top: top + s + 6, width: s + (n ? 28 : 60) }}>
        Saved
      </p>
    </>
  );
}

function LogPathsArt({ n }: { n: boolean }) {
  const ref = useLoop<HTMLDivElement>(6.5, 0.9);
  const step = 0.13;
  const labels = ["Bristol type", "Symptoms", "Frequency", "Notes"];
  if (n) {
    const xs = [0, 66, 132, 198];
    return (
      <div ref={ref} className="dg is-narrow" style={{ width: N, height: 372 }}>
        <p className="dg-h" style={{ left: 0, top: 0 }}>Full log</p>
        <p className="dg-sub" style={{ left: 0, top: 22, width: N }}>Four screens, for the whole picture</p>
        {xs.map((x, i) => (
          <Screen key={x} n left={x + 8} top={58} label={labels[i]} on={0.06 + i * step} off={0.06 + (i + 1) * step} />
        ))}
        {xs.slice(0, 3).map((x) => (
          <span key={x} className="dg-wire" style={{ left: x + 60, top: 92, width: 14 }} />
        ))}
        <span className="dg-wire" style={{ left: 258, top: 92, width: 36 }} />
        <Saved n left={298} top={77} t={0.06 + 4 * step} />

        <p className="dg-h" style={{ left: 0, top: 190 }}>Quick log</p>
        <p className="dg-sub" style={{ left: 0, top: 212, width: N }}>One tap, when you already know</p>
        <Screen n left={8} top={248} label="Tap your type" on={0.06} off={0.06 + step} />
        <span className="dg-wire" style={{ left: 60, top: 282, width: 234 }} />
        <Saved n left={298} top={267} t={0.06 + step} />
      </div>
    );
  }
  const xs = [140, 260, 380, 500];
  return (
    <div ref={ref} className="dg" style={{ width: 760, height: 360 }}>
      <p className="dg-h" style={{ left: 0, top: 34 }}>Full log</p>
      <p className="dg-sub" style={{ left: 0, top: 58, width: 110 }}>Four screens, for the whole picture</p>
      {xs.map((x, i) => (
        <Screen key={x} n={false} left={x} top={10} label={labels[i]} on={0.06 + i * step} off={0.06 + (i + 1) * step} />
      ))}
      {xs.slice(0, 3).map((x) => (
        <span key={x} className="dg-wire" style={{ left: x + 72, top: 54, width: 48 }} />
      ))}
      <span className="dg-wire" style={{ left: 572, top: 54, width: 100 }} />
      <Saved n={false} left={680} top={36} t={0.06 + 4 * step} />

      <p className="dg-h" style={{ left: 0, top: 232 }}>Quick log</p>
      <p className="dg-sub" style={{ left: 0, top: 256, width: 110 }}>One tap, when you already know</p>
      <Screen n={false} left={140} top={208} label="Tap your type" on={0.06} off={0.06 + step} />
      <span className="dg-wire" style={{ left: 212, top: 252, width: 460 }} />
      <Saved n={false} left={680} top={234} t={0.06 + step} />
    </div>
  );
}

export function LogPaths() {
  return (
    <Fit width={760} height={360} narrow={{ width: N, height: 372 }}>
      {(n) => <LogPathsArt key={String(n)} n={n} />}
    </Fit>
  );
}

/* ---------- 5. What AI would have cost ---------- */

function AiCostArt({ n }: { n: boolean }) {
  const ref = useLoop<HTMLDivElement>(7.5);
  const cardLeft = n ? 0 : 320;
  const cardW = n ? N : 420;
  return (
    <div ref={ref} className={`dg${n ? " is-narrow" : ""}`} style={{ width: n ? N : 760, height: n ? 440 : 300 }}>
      <div className="dg-grid" style={{ left: n ? 0 : 20, top: n ? 0 : 20 }}>
        {Array.from({ length: 100 }, (_, i) => (
          <i key={i} {...at(0.02 + Math.floor(i / 10) * 0.018 + (i % 10) * 0.002)} data-fx="fade" />
        ))}
      </div>
      <p className="dg-h" style={n ? { left: 190, top: 56 } : { left: 20, top: 224 }}>10,000 people</p>
      <p className="dg-sub" style={n ? { left: 190, top: 80, width: 150 } : { left: 20, top: 248, width: 240 }}>One log a day each. Every dot is a hundred people.</p>

      <div className="dg-tint is-clay dg-stack" style={{ left: cardLeft, top: n ? 200 : 20, width: cardW }} {...at(0.3)}>
        <p className="dg-k is-inline">If every log ran through a model</p>
        <p className="dg-stat">$11,000<span> a year</span></p>
        <p className="dg-sub">$0.003 a call, once a day, every user, before any revenue.</p>
      </div>
      <div className="dg-tint is-green dg-stack" style={{ left: cardLeft, top: n ? 348 : 162, width: cardW }} {...at(0.46)}>
        <p className="dg-k is-inline">A rule engine, on the phone</p>
        <p className="dg-stat">$0<span> at any number of users</span></p>
      </div>
    </div>
  );
}

export function AiCost() {
  return (
    <Fit width={760} height={300} narrow={{ width: N, height: 440 }}>
      {(n) => <AiCostArt key={String(n)} n={n} />}
    </Fit>
  );
}

/* ---------- 6. What it took to ship an update ---------- */

const NODES = ["Build", "Submit", "Processing", "Listing", "Review", "Live"];
// When the line reaches each node, and the snags it hits on the way.
const REACH = [0, 0.16, 0.3, 0.36, 0.52, 0.58];
const SNAGS: Record<number, { n: string; h: string; s: string }> = {
  0: { n: "1", h: "The upload kept failing.", s: "A dead file from an old refactor had corrupted in cloud sync." },
  1: { n: "2", h: "Submit had nowhere to go.", s: "The App Store Connect ID was missing from the submit profile." },
  3: { n: "3", h: "Screenshots bounced back.", s: "Rendered at 6.7 inch. Apple wanted the 6.9 inch master." },
};

function ShippingArt({ n }: { n: boolean }) {
  const ref = useLoop<HTMLDivElement>(9.5, 0.92);
  const x = (i: number) => (n ? 16 + i * 61.6 : 40 + i * 136);
  const capW = n ? 66 : 104;
  return (
    <div ref={ref} className={`dg${n ? " is-narrow" : ""}`} style={{ width: n ? N : 760, height: n ? 432 : 300 }}>
      <span className="dg-track" style={{ left: x(0), top: 36, width: x(5) - x(0) }} />
      {NODES.slice(0, 5).map((_, i) => (
        <span key={i} className="dg-progress" style={{ left: x(i), top: 36, width: x(i + 1) - x(i) }} {...at(REACH[i] + 0.04)} data-fx="grow-x" />
      ))}
      {NODES.map((name, i) => (
        <Fragment key={name}>
          <span className={`dg-node${SNAGS[i] ? " is-snag" : ""}`} style={{ left: x(i) - 7, top: 29 }} />
          {SNAGS[i] && <span className="dg-pulse" style={{ left: x(i) - 15, top: 21 }} {...at(REACH[i] + 0.02)} data-out={(REACH[i] + 0.12).toFixed(3)} data-fx="pop" />}
          <p className={`dg-cap${i === 2 || i === 4 ? " is-muted" : ""}`} style={{ left: x(i) - capW / 2, top: 54, width: capW }}>
            {name}
          </p>
        </Fragment>
      ))}
      <span className="dg-check" style={{ left: x(5) - 11, top: 25, width: 22, height: 22 }} {...at(0.66)} data-fx="pop">
        <svg viewBox="0 0 16 16" aria-hidden>
          <path d="M4 8.4 6.8 11 12 5.2" />
        </svg>
      </span>
      {Object.entries(SNAGS).map(([i, s], k) => (
        <div key={i} className="dg-card dg-stack is-snag" style={n ? { left: 0, top: 96 + k * 108, width: N } : { left: k * 260, top: 112, width: 240 }} {...at(REACH[Number(i)] + 0.05)}>
          <p className="dg-num">{s.n}</p>
          <p className="dg-h">{s.h}</p>
          <p className="dg-sub">{s.s}</p>
        </div>
      ))}
    </div>
  );
}

export function Shipping() {
  return (
    <Fit width={760} height={300} narrow={{ width: N, height: 432 }}>
      {(n) => <ShippingArt key={String(n)} n={n} />}
    </Fit>
  );
}

/* ---------- 7. Launch was the smallest part ---------- */

/** Fixed bar heights: the texture of work over time. */
const BARS = [10, 18, 8, 22, 14, 6, 12, 26, 16, 30, 20, 34, 18, 28, 38, 24, 32, 22, 40, 30, 26, 36, 44, 28, 34, 20, 38, 30, 42, 26, 32, 46, 36, 28, 40];
const WORK = [
  { h: "A design system", s: "and type scale, from scratch" },
  { h: "Every screen", s: "redesigned end to end" },
  { h: "New features", s: "quick log, history, streaks" },
  { h: "Onboarding rebuilt", s: "around real feedback" },
];

function TimelineArt({ n }: { n: boolean }) {
  const ref = useLoop<HTMLDivElement>(8);
  const W = n ? N : 760;
  const launch = n ? 54 : 120;
  const end = n ? 334 : 740;
  const bars = n ? BARS.filter((_, i) => i % 2 === 0) : BARS;
  const step = n ? 18.4 : 20.6;
  const startX = n ? 6 : 20;
  return (
    <div ref={ref} className={`dg${n ? " is-narrow" : ""}`} style={{ width: W, height: n ? 324 : 290 }}>
      {bars.map((h, i) => {
        const left = startX + i * step;
        const after = left > launch;
        return <i key={i} className={`dg-bar${after ? " is-green" : ""}`} style={{ left, top: 96 - h, height: h }} {...at((after ? 0.18 : 0.04) + i * (n ? 0.012 : 0.007))} data-fx="grow-y" />;
      })}
      <span className="dg-track" style={{ left: startX, top: 104, width: end - startX }} />
      <span className="dg-progress is-green" style={{ left: launch, top: 104, width: end - launch }} {...at(0.14)} data-fx="grow-x" />
      <p className="dg-k" style={{ left: startX, top: 118 }}>March</p>
      <p className="dg-k is-green" style={{ left: launch + 14, top: 118 }} {...at(0.16)} data-fx="fade">Everything since</p>

      <span className="dg-marker" style={{ left: launch - 6, top: 98 }} {...at(0.08)} data-fx="pop" />
      <p className="dg-h" style={n ? { left: 0, top: 0, width: 200 } : { left: launch - 60, top: 0, width: 200 }} {...at(0.08)}>v1.0.1 goes live</p>
      <span className="dg-marker is-green" style={{ left: end - 6, top: 98 }} {...at(0.62)} data-fx="pop" />
      <p className="dg-h is-right" style={n ? { right: 0, top: 22, width: 220 } : { left: end - 200, top: 0, width: 200 }} {...at(0.62)}>v1.0.2, where it is now</p>

      {WORK.map((w, i) => (
        <div
          key={w.h}
          className="dg-card dg-stack is-tight"
          style={n ? { left: (i % 2) * 176, top: 152 + Math.floor(i / 2) * 82, width: 164 } : { left: launch + i * 156, top: 160, width: 146 }}
          {...at(0.28 + i * 0.07)}
        >
          <p className="dg-h is-small">{w.h}</p>
          <p className="dg-sub">{w.s}</p>
        </div>
      ))}
    </div>
  );
}

export function Timeline() {
  return (
    <Fit width={760} height={290} narrow={{ width: N, height: 324 }}>
      {(n) => <TimelineArt key={String(n)} n={n} />}
    </Fit>
  );
}

/** The shared look of every diagram, rendered once on the page. */
export function DiagramStyles() {
  return (
    <style>{`
      .dg { position: relative; font-family: var(--font-geist-sans), -apple-system, "Segoe UI", system-ui, sans-serif; color: #171717; }
      .dg > * { position: absolute; margin: 0; }
      .dg p { margin: 0; }
      .dg-card { background: #fff; border-radius: 14px; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
      .dg.dg-card { position: relative; }
      .dg-stack { display: grid; gap: 4px; padding: 16px 18px; }
      .dg-stack.is-tight { padding: 12px 14px; }
      .dg-stack > * { position: static !important; }
      .dg-ghost { border: 1px dashed rgba(23,23,23,0.16); border-radius: 14px; }
      .dg-tint { border-radius: 14px; }
      .dg-tint.is-clay { background: #F7EAE3; }
      .dg-tint.is-green { background: #E7F1E8; }

      .dg-k { font-size: 12.5px; color: #928C88; }
      .dg-k.is-inline { position: static; }
      .dg-k.is-green { color: #4F8A5B; }
      .dg-h { font-size: 15px; font-weight: 500; line-height: 1.35; letter-spacing: -0.01em; color: #171717; }
      .dg-h.is-small { font-size: 13.5px; }
      .dg-h.is-muted { color: #A39E99; }
      .dg-h.is-right { text-align: right; }
      .dg-sub { font-size: 12.5px; line-height: 1.45; color: #635D58; }
      .dg-sub.is-muted { color: #B5B0AB; }
      .dg-cap { font-size: 12.5px; color: #635D58; text-align: center; }
      .dg-cap.is-muted { color: #B5B0AB; }
      .dg-note { font-size: 13px; line-height: 1.45; color: #635D58; }
      .dg-note.is-clay { color: #B4573A; }
      .dg-tag { font-size: 11.5px; color: #928C88; }
      .dg-num { width: 20px; height: 20px; display: grid; place-items: center; margin-bottom: 4px; border-radius: 50%; background: #F7EAE3; color: #B4573A; font-size: 11px; font-weight: 600; }
      .dg-stat { font-size: 30px; font-weight: 500; letter-spacing: -0.03em; line-height: 1.15; }
      .is-clay .dg-stat { color: #B4573A; }
      .is-green .dg-stat { color: #4F8A5B; }
      .dg-stat span { margin-left: 6px; font-size: 13px; font-weight: 400; letter-spacing: 0; color: #635D58; }

      .dg-row { padding: 7px 10px; border-radius: 8px; background: #F6F5F4; font-size: 13px; }
      .dg-row.is-accent { background: #E7F1E8; color: #2F5E3A; }
      .dg-h + .dg-row { margin-top: 6px; }
      .dg-foot { margin-top: 6px; font-size: 12px; color: #928C88; }
      .dg-pill { padding: 3px 9px; border-radius: 999px; background: #fff; box-shadow: 0 0 0 1px rgba(23,23,23,0.06); font-size: 11.5px; color: #4F8A5B; }
      .dg-badge { padding: 2px 8px; border-radius: 6px; font-size: 11.5px; font-weight: 500; }
      .dg-badge.is-clay { background: #F7EAE3; color: #B4573A; }
      .dg-badge.is-green { background: #E7F1E8; color: #2F5E3A; }

      /* Lines, drawn as boxes so they can draw themselves with scaleX/Y. */
      .dg-wire, .dg-track, .dg-progress, .dg-bracket { height: 1.5px; transform-origin: left center; }
      .dg-wire { background: #D9D4CF; }
      .dg-wire.is-v { width: 1.5px; transform-origin: center top; }
      .dg-wire.is-arrow::after { content: ""; position: absolute; right: -1px; top: -3.5px; border: 4.5px solid transparent; border-left: 6px solid #B5B0AB; border-right: 0; }
      .dg-wire.is-arrow-down::after { content: ""; position: absolute; bottom: -1px; left: -3.75px; border: 4.5px solid transparent; border-top: 6px solid #B5B0AB; border-bottom: 0; }
      .dg-track { background: #E6E2DE; }
      .dg-progress { background: #171717; }
      .dg-progress.is-green { background: #7EB77F; height: 2px; }
      .dg-bracket { height: 2px; border-radius: 2px; background: #B5B0AB; }
      .dg-bracket.is-clay { background: #D9876A; }
      .dg-divider { width: 1px; background: rgba(23,23,23,0.08); }

      .dg-day { border-radius: 50%; }
      .dg-day.is-empty { box-shadow: inset 0 0 0 1.5px #D9D4CF; }
      .is-narrow .dg-day.is-empty { box-shadow: inset 0 0 0 1.25px #D9D4CF; }
      .dg-day.is-logged { background: #171717; }
      .dg-flag { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; color: #B4573A; white-space: nowrap; }
      .dg-flag.is-flip { flex-direction: row-reverse; }
      .dg-pin { width: 8px; height: 8px; border-radius: 50%; background: #D9876A; }

      .dg-screen { width: 72px; height: 96px; padding: 12px 10px; display: grid; gap: 6px; align-content: start; border-radius: 12px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.05), 0 8px 20px -14px rgba(23,23,23,0.25); }
      .dg-screen.is-sm { width: 52px; height: 70px; padding: 9px 7px; gap: 4px; border-radius: 10px; }
      .dg-screen i { display: block; height: 6px; border-radius: 3px; background: #EEEBE8; }
      .dg-screen.is-sm i { height: 4px; }
      .dg-screen i.is-short { width: 60%; }
      .dg-screen b { display: block; height: 22px; margin-top: 4px; border-radius: 6px; background: #E7F1E8; }
      .dg-screen.is-sm b { height: 16px; margin-top: 2px; }
      .dg-ring { box-shadow: 0 0 0 2px #7EB77F; }
      .dg-check { display: grid; place-items: center; border-radius: 50%; background: #171717; }
      .dg-check svg { width: 55%; height: 55%; fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

      .dg-traveler { width: 9px; height: 9px; border-radius: 50%; background: #7EB77F; animation: dg-travel 2.6s cubic-bezier(0.45, 0, 0.2, 1) infinite; }
      .dg-traveler.is-v { animation-name: dg-travel-y; }
      @keyframes dg-travel {
        0% { transform: translateX(0); opacity: 0; }
        12% { opacity: 1; }
        70% { transform: translateX(131px); opacity: 1; }
        82%, 100% { transform: translateX(131px); opacity: 0; }
      }
      @keyframes dg-travel-y {
        0% { transform: translateY(0); opacity: 0; }
        12% { opacity: 1; }
        70% { transform: translateY(51px); opacity: 1; }
        82%, 100% { transform: translateY(51px); opacity: 0; }
      }

      .dg-grid { display: grid; grid-template-columns: repeat(10, 8px); gap: 10px; }
      .dg-grid i { width: 8px; height: 8px; border-radius: 50%; background: #CFC9C3; }

      .dg-node { width: 14px; height: 14px; border-radius: 50%; background: #fff; box-shadow: inset 0 0 0 1.5px #CFC9C3; }
      .dg-node.is-snag { box-shadow: inset 0 0 0 1.5px #D9876A; }
      .dg-pulse { width: 30px; height: 30px; border-radius: 50%; box-shadow: 0 0 0 1.5px #D9876A; }
      .is-narrow .dg-cap { font-size: 11.5px; }

      .dg-bar { width: 6px; border-radius: 3px; background: #CFC9C3; transform-origin: bottom center; }
      .dg-bar.is-green { background: #A9CFAA; }
      .dg-marker { width: 14px; height: 14px; border-radius: 50%; background: #171717; box-shadow: 0 0 0 4px #fff; }
      .dg-marker.is-green { background: #4F8A5B; }

      @media (prefers-reduced-motion: reduce) {
        .dg-traveler { animation: none; opacity: 0; }
      }
    `}</style>
  );
}
