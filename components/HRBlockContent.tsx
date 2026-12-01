"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, Half, Pair, Panel } from "@/components/case/kit";
import { useLoop } from "@/components/case/useLoop";
import { HRB, HRB_ACCENT, HRB_PROCESS, HRB_SECTIONS, HRB_STORY } from "@/lib/hrBlockData";

/** H&R Block is a look into the role rather than one case study: what I own
 *  and have shipped, what I've done there in my own words, and how a project
 *  moves. It's built on the shared case study kit like the others. There's no
 *  product work to show here, so the visuals are the role itself: a sheet of
 *  what I own and shipped, and the process drawn as a loop. */

/** The H&R Block mark: the green square with the name knocked out. */
const LOGO = "M0 0h56v56H0V0zm9.7 33.1H7.2v-3.5h-3v9.7h3v-3.5h2.5v3.5h3.1v-9.7H9.7v3.5zM22 37.3c.3-.6.4-1.3.4-1.9v-1.5h-2.1v1.4L18 32.8c-.2-.3-.4-.5-.4-.8 0-.4.3-.6.7-.6.4 0 .7.3.7.7v.5h2.3V32c0-1.5-1.3-2.5-3.1-2.5-1.9 0-3.2 1-3.2 2.5 0 .4.1 1.1.8 1.7-.9.4-1.8 1.3-1.8 2.7 0 1.9 1.5 3.2 4.2 3.2.9 0 1.8-.3 2.4-.7l.4.5h2.7L22 37.3zm-3.7.2c-.7 0-1.6-.4-1.6-1.3 0-.5.3-.9.7-1.1 0 0 1.6 1.8 1.9 2.1-.2.2-.6.3-1 .3zm9.3-.7h.9l1.5 2.5h3.5l-1.9-3.1c1-.6 1.7-1.7 1.7-3.1 0-2.1-1.3-3.6-3.8-3.6h-4.9v9.7h3v-2.4zm0-4.8h1.5c.7 0 1.1.5 1.1 1.2s-.4 1.2-1.1 1.2h-1.5V32zM10.8 46.7c.8-.4 1.3-1.2 1.3-2.2C12.1 43 11 42 9.2 42h-5v9.7h5.1c2.2 0 3.4-1.1 3.4-2.8 0-1.1-.7-1.9-1.9-2.2zm-3.7-2.4h1.4c.4 0 .7.3.7.7 0 .5-.3.8-.7.8H7.1v-1.5zm2 5.2h-2v-1.6h2c.5 0 .8.4.8.8s-.3.8-.8.8zM17 42h-3v9.7h6.9v-2.5H17V42zm9.4-.2c-3 0-4.6 1.8-4.6 4.4v1.2c0 2.6 1.6 4.4 4.6 4.4S31 50 31 47.4v-1.2c0-2.6-1.6-4.4-4.6-4.4zm1.6 5.9c0 1.1-.6 1.7-1.6 1.7s-1.6-.6-1.6-1.7v-1.6c0-1.1.6-1.7 1.6-1.7s1.6.6 1.6 1.7v1.6zm8.6-3.3c1.1 0 1.5.7 1.5 1.4H41c-.1-2.2-1.6-4-4.3-4-3.1 0-4.6 1.8-4.6 4.4v1.3c0 2.6 1.5 4.4 4.6 4.4 2.7 0 4.3-1.8 4.3-4h-2.9c-.1.7-.4 1.4-1.5 1.4-1 0-1.5-.7-1.5-1.7v-1.5c0-1.1.5-1.7 1.5-1.7zM51.3 42h-3.4l-2 3.4h-.2V42h-3v9.7h3v-4h.2l2 4h3.6l-2.8-5.3 2.6-4.4zm1.4.3h-.3v.7h.2v-.2l.1.2h.3l-.1-.2c0-.1.1-.2.1-.3 0-.2-.1-.2-.3-.2zm0 .3l-.1-.1.1.1c0-.1 0-.1 0 0zm-.1-.8c-.5 0-.8.4-.8.8s.3.8.8.8.8-.4.8-.8c.1-.4-.3-.8-.8-.8zm0 1.4c-.4 0-.6-.3-.6-.6 0-.4.2-.6.6-.6.4 0 .6.3.6.6.1.4-.2.6-.6.6z";

/** What I own, and what's shipped, as one sheet. */
function RoleSheet() {
  const own = HRB.columns.find((c) => c.label === "What I own")!;
  return (
    <div className="hb-sheet">
      <div>
        <p className="hb-k">What I own</p>
        <ul>
          {own.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="hb-k">Shipped</p>
        <ul className="is-shipped">
          {HRB.shipped.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The six steps on one line, built in order: squares where I lead, circles
 *  where I work with others. */
function Flow() {
  const ref = useLoop<HTMLDivElement>(7);
  return (
    <div ref={ref} className="hb-flow">
      <span className="hb-flow-line" data-at="0.04" data-fx="grow-x" />
      <ol>
        {HRB_PROCESS.map((s, i) => (
          <li key={s.title} className={s.lead ? "is-lead" : undefined} data-at={(0.06 + i * 0.07).toFixed(2)} data-fx="pop">
            <i />
            <span>{s.title}</span>
          </li>
        ))}
      </ol>
      <p className="hb-legend">
        <span>
          <i className="is-lead" /> I lead
        </span>
        <span>
          <i /> With others
        </span>
      </p>
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function HRBlockContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";
  const team = HRB.columns.find((c) => c.label === "Who I work with")!.items;
  const tools = HRB.columns.find((c) => c.label === "Tools")!.items;
  const pairs = [HRB_STORY.slice(0, 2), HRB_STORY.slice(2, 4)];

  const body = (
    <CasePage accent={HRB_ACCENT}>
      <CaseHeader
        icon={
          <svg viewBox="0 0 56 56" aria-label="H&R Block" style={{ display: "block", width: "100%", height: "100%", fill: HRB_ACCENT }}>
            <path d={LOGO} />
          </svg>
        }
        year={`Now · ${HRB.role}`}
        title={HRB.title}
        summary="I design pages across hrblock.com."
        lede={HRB.intro}
        facts={[
          { label: "Role", lines: [HRB.role] },
          { label: "Who I work with", lines: team },
          { label: "Tools", lines: tools },
        ]}
      />

      {/* ── Role ── */}
      <Block
        id="role"
        label="Role"
        heading="What I own, and what I've shipped"
        media={
          <Panel>
            <RoleSheet />
          </Panel>
        }
      >
        <p>Each page comes to me as a brief and leaves as a locked file the authors can build from. Everything between is mine to design.</p>
      </Block>

      {/* ── The work: experience, two ideas at a time ── */}
      {pairs.map((pair, k) => (
        <Pair key={k} id={k === 0 ? "the-work" : undefined}>
          {pair.map((s) => (
            <Half key={s.lead} label="The work" heading={s.lead.replace(/\.$/, "")}>
              <p>{s.body}</p>
            </Half>
          ))}
        </Pair>
      ))}

      {/* ── Process ── */}
      <Block
        id="process"
        label="Process"
        heading="Six steps, every page"
        media={
          <>
            <Panel>
              <Flow />
            </Panel>
            <Caption>I lead design and lockdown, and work alongside everyone else.</Caption>
            <ol className="hb-steps">
              {HRB_PROCESS.map((s, i) => (
                <li key={s.title}>
                  <span>{pad(i + 1)}</span>
                  <strong>{s.title}</strong>
                  <p>{s.body}</p>
                  <p className="is-with">{s.with ? `With ${s.with}` : "Mine"}</p>
                </li>
              ))}
            </ol>
          </>
        }
      >
        <p>I lead the design from kickoff to a locked file, and stay on call after it&apos;s built.</p>
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{`
        /* The H&R Block mark is a sharp square; don't round it. */
        .ck-icon { border-radius: 0; }
        .hb-sheet {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px;
          width: min(640px, 100%); padding: 28px 32px; border-radius: 14px; background: #fff;
          box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18);
        }
        .hb-k { margin: 0 0 12px; font-size: 13px; color: var(--ck-label); }
        .hb-sheet ul { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
        .hb-sheet li { display: flex; align-items: baseline; gap: 10px; font-size: 15px; line-height: 1.4; color: var(--ck-ink); }
        .hb-sheet li::before { content: ""; flex: none; width: 8px; height: 1px; background: #B5B0AB; transform: translateY(-4px); }
        .hb-sheet .is-shipped li::before { width: 6px; height: 6px; border-radius: 1px; background: ${HRB_ACCENT}; transform: translateY(-1px); }

        .hb-flow { position: relative; width: min(760px, 100%); }
        .hb-flow-line { position: absolute; left: 8.33%; right: 8.33%; top: 11px; height: 1.5px; background: #D9D4CF; transform-origin: left center; }
        .hb-flow ol { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; }
        .hb-flow li { display: grid; justify-items: center; gap: 14px; font-size: 13px; color: var(--ck-body); text-align: center; }
        .hb-flow li i { width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: inset 0 0 0 1.5px #B5B0AB; }
        .hb-flow li.is-lead i { border-radius: 5px; background: ${HRB_ACCENT}; box-shadow: none; }
        .hb-flow li.is-lead span { color: var(--ck-ink); }
        .hb-legend { display: flex; justify-content: center; gap: 24px; margin: 40px 0 0; font-size: 12.5px; color: var(--ck-label); }
        .hb-legend span { display: inline-flex; align-items: center; gap: 8px; }
        .hb-legend i { width: 10px; height: 10px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px #B5B0AB; }
        .hb-legend i.is-lead { border-radius: 2px; background: ${HRB_ACCENT}; box-shadow: none; }

        .hb-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 32px; margin: 56px 0 0; padding: 0; list-style: none; }
        .hb-steps span { display: block; margin-bottom: 8px; font-size: 13px; color: var(--ck-label); font-variant-numeric: tabular-nums; }
        .hb-steps strong { display: block; margin-bottom: 4px; font-size: 16px; font-weight: 500; color: var(--ck-ink); }
        .hb-steps p { margin: 0; font-size: 15px; line-height: 1.55; color: var(--ck-body); }
        .hb-steps .is-with { margin-top: 8px; font-size: 13px; color: var(--ck-label); }

        @media (max-width: 760px) {
          .hb-sheet { grid-template-columns: minmax(0, 1fr); gap: 28px; padding: 22px; }
          .hb-flow ol { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 28px; }
          .hb-flow-line { display: none; }
          .hb-steps { grid-template-columns: minmax(0, 1fr); gap: 28px; }
        }
      `}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={HRB_SECTIONS} accentColor={HRB_ACCENT} />
      <CaseStudyNav sections={HRB_SECTIONS} accentColor={HRB_ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
