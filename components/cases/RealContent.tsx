"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyNav from "@/components/CaseStudyNav";
import {
  CaseStudyBottomNav,
  type CaseStudyContentProps,
} from "@/components/CaseStudyShell";
import {
  Block,
  Caption,
  CaseHeader,
  CasePage,
  Panel,
} from "@/components/case/kit";
import { Closing } from "@/components/case/extras";

/* Real: three small fixes to a sports app I use. Each screen is shown as
 * a before and after pair, with every change boxed and numbered on both
 * phones so the difference is obvious without reading the whole screen. */

export const REAL_SLUG = "real";
export const REAL_ACCENT = "#FF5A1F";
export const REAL_SECTIONS = [
  { id: "context", label: "What Real is" },
  { id: "scores", label: "Scores" },
  { id: "play", label: "Play detail" },
  { id: "comments", label: "Comments" },
  { id: "outcome", label: "Outcome" },
];

/** A box on a 393 x 852 phone screen. */
type Box = [x: number, y: number, w: number, h: number];
type Change = { title: string; body: string; after: Box; before?: Box };
type Screen = {
  id: string;
  label: string;
  heading: string;
  body: string;
  name: string;
  changes: Change[];
};

const SCREENS: Screen[] = [
  {
    id: "scores",
    label: "01 · Scores home",
    heading: "Finding your sport and event, faster",
    body: "The scores you came for sat behind two long rows of text tabs. Switching sports meant scrolling plain labels, which is slow to scan and easy to overshoot. The World Cup was buried in the middle of the second row.",
    name: "Scores home",
    changes: [
      {
        title: "Icon pills for sports",
        body: "An icon per sport, so you scan by shape instead of reading.",
        before: [4, 94, 386, 30],
        after: [10, 106, 380, 40],
      },
      {
        title: "The World Cup, featured",
        body: "The event people open this screen for gets its own live card.",
        before: [40, 132, 42, 26],
        after: [12, 148, 152, 50],
      },
      {
        title: "Cleaner match cards",
        body: "Flag, score, then the country in gray. Live and Final badges sit top right, so names never wrap.",
        before: [12, 240, 380, 180],
        after: [6, 330, 386, 214],
      },
      {
        title: "Players or countries",
        body: "One toggle switches the ranking between players and national teams.",
        after: [16, 620, 182, 36],
      },
    ],
  },
  {
    id: "play",
    label: "02 · Play detail",
    heading: "The player's night, without leaving the play",
    body: "The play was there, but the player's stats for the game weren't. A big Performance button took over the screen and still sent you somewhere else for points, rebounds and assists.",
    name: "Play detail",
    changes: [
      {
        title: "A game stat card under the play",
        body: "Points, rebounds and assists up top. Shooting, blocks, steals and minutes below.",
        after: [16, 226, 362, 186],
      },
      {
        title: "A smaller Performance button",
        body: "Still there for the deep dive, now a compact action inside the card.",
        before: [12, 192, 370, 34],
        after: [30, 418, 334, 48],
      },
      {
        title: "Tighter hierarchy",
        body: "The play title leads and the attribution lines shrink, so the eye goes play, stats, chart.",
        before: [10, 102, 374, 84],
        after: [12, 128, 368, 82],
      },
    ],
  },
  {
    id: "comments",
    label: "03 · Comments",
    heading: "Chat that still feels like the game",
    body: "Opening comments felt like leaving the game. Chat took the full screen, and the only way out was a close button stranded in the bottom right, where nobody looks for back.",
    name: "Comments",
    changes: [
      {
        title: "Back moves to the top left",
        body: "Where people expect the exit. The score shrinks into a compact game bar.",
        before: [336, 772, 50, 50],
        after: [8, 54, 300, 42],
      },
      {
        title: "Chat as a sheet over the game",
        body: "A panel with a grab handle, so it reads as something on top of the game.",
        before: [4, 56, 386, 34],
        after: [140, 104, 114, 22],
      },
      {
        title: "Chat, Plays and Stats tabs",
        body: "Comments become one tab of the live game, so you never feel moved away from it.",
        after: [12, 126, 176, 40],
      },
      {
        title: "A real send button",
        body: "The composer's close icon becomes an up arrow that sends.",
        after: [326, 790, 56, 56],
      },
    ],
  },
];

const pct = ([x, y, w, h]: Box) => ({
  left: `${(x / 393) * 100}%`,
  top: `${(y / 852) * 100}%`,
  width: `${(w / 393) * 100}%`,
  height: `${(h / 852) * 100}%`,
});

/** One phone screenshot with its numbered boxes. */
function Shot({
  src,
  alt,
  label,
  boxes,
  on,
}: {
  src: string;
  alt: string;
  label: string;
  boxes: (Box | undefined)[];
  on: number | null;
}) {
  return (
    <figure className="rl-shot">
      <figcaption>{label}</figcaption>
      <div className="rl-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={393}
          height={852}
          loading="lazy"
          decoding="async"
        />
        {boxes.map((b, i) =>
          b ? (
            <span
              key={i}
              className={`rl-box${on === null ? "" : on === i ? " is-on" : " is-off"}`}
              style={pct(b)}
              aria-hidden
            >
              <b>{i + 1}</b>
            </span>
          ) : null,
        )}
      </div>
    </figure>
  );
}

/** Before and after side by side; the list of changes drives the highlight. */
function Compare({ s }: { s: Screen }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <>
      <Panel style={{ minHeight: 0 }}>
        <div className="rl-compare">
          <div className="rl-pair">
            <Shot
              src={`/cases/real/${s.id}-before.webp`}
              alt={`${s.name}, the original screen`}
              label="Before"
              boxes={s.changes.map((c) => c.before)}
              on={on}
            />
            <Shot
              src={`/cases/real/${s.id}-after.webp`}
              alt={`${s.name}, my redesign`}
              label="After"
              boxes={s.changes.map((c) => c.after)}
              on={on}
            />
          </div>
          <ol
            className="rl-changes"
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setOn(null);
            }}
          >
            {s.changes.map((c, i) => (
              <li key={c.title}>
                <button
                  type="button"
                  className={on === i ? "is-on" : undefined}
                  aria-pressed={on === i}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setOn(i);
                  }}
                  onClick={() => setOn((v) => (v === i ? null : i))}
                >
                  <b>{i + 1}</b>
                  <span>
                    <strong>{c.title}</strong>
                    <em>{c.body}</em>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </Panel>
      <Caption>
        Each number marks one change on both screens. Hover or tap a change to
        spotlight it.
      </Caption>
    </>
  );
}

export default function RealContent({
  variant = "page",
  onClose,
}: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={REAL_ACCENT}>
      <CaseHeader
        year="Self-initiated"
        title="Real"
        summary="Three small fixes to Real, a sports app I use all the time, each aimed at friction while you follow a live game."
        lede="I designed and hand-coded every new screen as a working mockup, then cold-messaged the founder to share it. He took the meeting."
        facts={[
          { label: "Role", lines: ["Product designer"] },
          { label: "Team", lines: ["Solo"] },
          { label: "Built with", lines: ["Hand-coded HTML and CSS"] },
          { label: "Outcome", lines: ["A meeting with the founder"] },
        ]}
      >
        <Panel style={{ minHeight: 0 }}>
          <div className="rl-trio">
            {SCREENS.map((s) => (
              <div key={s.id} className="rl-screen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/cases/real/${s.id}-after.webp`}
                  alt={`${s.name}, redesigned`}
                  width={393}
                  height={852}
                />
              </div>
            ))}
          </div>
        </Panel>
        <Caption>
          My three redesigned screens: scores, a single play, and the game chat.
        </Caption>
      </CaseHeader>

      <Block
        id="context"
        label="What Real is"
        heading="A sports app built around the live game"
      >
        <p>
          Real is an app for following sports as they happen. You get live
          scores, every play as it lands with the player&apos;s stats, and a
          chat full of other fans watching the same game.
        </p>
        <p>
          It already had a design system I liked, so this was never a rebrand. I
          picked three moments where the app got in the way of the game and
          fixed only those. Each one is below as the original screen next to
          mine, with every change numbered.
        </p>
      </Block>

      {SCREENS.map((s) => (
        <Block
          key={s.id}
          id={s.id}
          label={s.label}
          heading={s.heading}
          media={<Compare s={s} />}
        >
          <p>{s.body}</p>
        </Block>
      ))}

      <Block
        id="outcome"
        label="Outcome"
        heading="A cold message that turned into a meeting"
      >
        <p>
          I built the new screens in HTML and CSS instead of flat images, so the
          founder could scroll and tap through them like the real app. Then I
          sent them to him directly. He liked them and took a meeting to talk
          through the work. He went quiet after that, but the screens above are
          exactly what he saw.
        </p>
        <Closing
          href="/real/index.html"
          label="Open the working mockups"
          note="Real is a third-party app. This concept is my own, and I have no affiliation with the company."
        />
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{`
        .rl-trio { display: grid; grid-template-columns: repeat(3, minmax(0, 220px)); justify-content: center; gap: 24px; width: 100%; }
        .rl-compare { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); align-items: center; gap: 40px; width: 100%; }
        .rl-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 220px)); justify-content: center; gap: 20px; width: 100%; }
        .rl-shot { margin: 0; display: grid; gap: 12px; justify-items: center; }
        .rl-shot figcaption { font-size: 13px; color: var(--ck-label); }
        .rl-screen { position: relative; width: 100%; border-radius: 22px; overflow: hidden; background: #000; box-shadow: 0 1px 2px rgba(23,23,23,0.08), 0 22px 44px -22px rgba(23,23,23,0.4); }
        .rl-screen img { display: block; width: 100%; height: auto; }

        .rl-box { position: absolute; border: 2px solid var(--ck-accent); border-radius: 8px; transition: opacity 180ms cubic-bezier(0.23,1,0.32,1), box-shadow 180ms cubic-bezier(0.23,1,0.32,1); }
        .rl-box b { position: absolute; top: -9px; left: -9px; display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--ck-accent); color: #fff; font-size: 11px; font-weight: 600; line-height: 1; }
        .rl-box.is-off { opacity: 0.18; }
        .rl-box.is-on { box-shadow: 0 0 0 999px rgba(0,0,0,0.45); z-index: 1; }

        .rl-changes { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
        .rl-changes button { display: flex; gap: 12px; width: calc(100% + 24px); padding: 12px; margin: 0 -12px; border: 0; border-radius: 10px; background: none; font: inherit; text-align: left; cursor: pointer; transition: background-color 160ms cubic-bezier(0.23,1,0.32,1); }
        .rl-changes button.is-on { background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.06); }
        .rl-changes button:focus-visible { outline: 2px solid var(--ck-accent); outline-offset: 0; }
        .rl-changes b { flex: none; display: grid; place-items: center; width: 22px; height: 22px; margin-top: 1px; border-radius: 50%; background: var(--ck-accent); color: #fff; font-size: 12px; font-weight: 600; }
        .rl-changes strong { display: block; font-size: 15.5px; font-weight: 500; line-height: 1.4; color: var(--ck-ink); }
        .rl-changes em { display: block; margin-top: 2px; font-style: normal; font-size: 14.5px; line-height: 1.55; color: var(--ck-body); }

        @media (max-width: 760px) {
          .rl-trio { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
          .rl-trio .rl-screen { border-radius: 12px; }
          .rl-pair { gap: 12px; }
          .rl-screen { border-radius: 16px; }
          .rl-box { border-width: 1.5px; border-radius: 5px; }
          .rl-box b { top: -7px; left: -7px; width: 14px; height: 14px; font-size: 9px; }
          .rl-compare { grid-template-columns: minmax(0, 1fr); gap: 20px; }
          .rl-changes button { width: 100%; margin: 0; padding: 10px; }
        }
        @media (prefers-reduced-motion: reduce) { .rl-box, .rl-changes button { transition: none; } }
      `}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={REAL_SECTIONS} accentColor={REAL_ACCENT} />
      <CaseStudyNav sections={REAL_SECTIONS} accentColor={REAL_ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
