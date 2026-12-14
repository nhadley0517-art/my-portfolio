"use client";

import { useRef, useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, Panel, PanelRow } from "@/components/case/kit";
import { useLoop } from "@/components/case/useLoop";
import {
  AI,
  AUDIENCES,
  FHF,
  HRB,
  HRB_ACCENT,
  HRB_INDEX,
  HRB_PROCESS,
  HRB_SECTIONS,
  HRB_STATS,
  HRB_TIMELINE,
  LIBRARY,
  SEASONS,
  SMB,
  TESTS,
  TIS,
} from "@/lib/hrBlockData";

/** H&R Block: one role, four projects. The six-step process is stated once,
 *  then every project gets the same beats (the brief, what the data said,
 *  what I decided, what shipped) so the difference in reasoning is what
 *  stands out. Screens are captured from the live pages; everything else is
 *  redrawn from the kickoff decks. Captions are numbered figures. */

/** The H&R Block mark: the green square with the name knocked out. */
const LOGO = "M0 0h56v56H0V0zm9.7 33.1H7.2v-3.5h-3v9.7h3v-3.5h2.5v3.5h3.1v-9.7H9.7v3.5zM22 37.3c.3-.6.4-1.3.4-1.9v-1.5h-2.1v1.4L18 32.8c-.2-.3-.4-.5-.4-.8 0-.4.3-.6.7-.6.4 0 .7.3.7.7v.5h2.3V32c0-1.5-1.3-2.5-3.1-2.5-1.9 0-3.2 1-3.2 2.5 0 .4.1 1.1.8 1.7-.9.4-1.8 1.3-1.8 2.7 0 1.9 1.5 3.2 4.2 3.2.9 0 1.8-.3 2.4-.7l.4.5h2.7L22 37.3zm-3.7.2c-.7 0-1.6-.4-1.6-1.3 0-.5.3-.9.7-1.1 0 0 1.6 1.8 1.9 2.1-.2.2-.6.3-1 .3zm9.3-.7h.9l1.5 2.5h3.5l-1.9-3.1c1-.6 1.7-1.7 1.7-3.1 0-2.1-1.3-3.6-3.8-3.6h-4.9v9.7h3v-2.4zm0-4.8h1.5c.7 0 1.1.5 1.1 1.2s-.4 1.2-1.1 1.2h-1.5V32zM10.8 46.7c.8-.4 1.3-1.2 1.3-2.2C12.1 43 11 42 9.2 42h-5v9.7h5.1c2.2 0 3.4-1.1 3.4-2.8 0-1.1-.7-1.9-1.9-2.2zm-3.7-2.4h1.4c.4 0 .7.3.7.7 0 .5-.3.8-.7.8H7.1v-1.5zm2 5.2h-2v-1.6h2c.5 0 .8.4.8.8s-.3.8-.8.8zM17 42h-3v9.7h6.9v-2.5H17V42zm9.4-.2c-3 0-4.6 1.8-4.6 4.4v1.2c0 2.6 1.6 4.4 4.6 4.4S31 50 31 47.4v-1.2c0-2.6-1.6-4.4-4.6-4.4zm1.6 5.9c0 1.1-.6 1.7-1.6 1.7s-1.6-.6-1.6-1.7v-1.6c0-1.1.6-1.7 1.6-1.7s1.6.6 1.6 1.7v1.6zm8.6-3.3c1.1 0 1.5.7 1.5 1.4H41c-.1-2.2-1.6-4-4.3-4-3.1 0-4.6 1.8-4.6 4.4v1.3c0 2.6 1.5 4.4 4.6 4.4 2.7 0 4.3-1.8 4.3-4h-2.9c-.1.7-.4 1.4-1.5 1.4-1 0-1.5-.7-1.5-1.7v-1.5c0-1.1.5-1.7 1.5-1.7zM51.3 42h-3.4l-2 3.4h-.2V42h-3v9.7h3v-4h.2l2 4h3.6l-2.8-5.3 2.6-4.4zm1.4.3h-.3v.7h.2v-.2l.1.2h.3l-.1-.2c0-.1.1-.2.1-.3 0-.2-.1-.2-.3-.2zm0 .3l-.1-.1.1.1c0-.1 0-.1 0 0zm-.1-.8c-.5 0-.8.4-.8.8s.3.8.8.8.8-.4.8-.8c.1-.4-.3-.8-.8-.8zm0 1.4c-.4 0-.6-.3-.6-.6 0-.4.2-.6.6-.6.4 0 .6.3.6.6.1.4-.2.6-.6.6z";

const A = "/hrb";
const pad = (n: number) => String(n).padStart(2, "0");

/** A numbered figure caption. */
function Fig({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <Caption>
      <span className="hb-fig">Fig. {n}</span>
      {children}
    </Caption>
  );
}

/** A screen captured from the live site. */
function Shot({ src, alt, w, h, eager }: { src: string; alt: string; w: number; h: number; eager?: boolean }) {
  return <img src={`${A}/${src}`} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

/** A white screenshot set as a card on the grey panel, so its edges read. */
function Framed({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <Panel style={{ minHeight: 0, padding: 28 }}>
      <div className="hb-frame">
        <Shot src={src} alt={alt} w={w} h={h} />
      </div>
    </Panel>
  );
}

/** A long screen in a panel that takes its height from its neighbor and
 *  shows the top. On a phone, where panels stack, it gets a fixed shape. */
function Tall({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <div className="ck-panel is-flush hb-tall">
      <img src={`${A}/${src}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </div>
  );
}

/** A phone screen captured from the live site, at phone size, with rounded
 *  corners so it reads as a device without drawing one. */
function Phone({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <div className="hb-phone">
      <img src={`${A}/${src}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </div>
  );
}

/** A row of big numbers. */
function Stats({ items }: { items: { value: string; label: string; note?: string }[] }) {
  return (
    <dl className="hb-stats" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((s) => (
        <div key={s.label}>
          <dt>{s.value}</dt>
          <dd>{s.label}</dd>
          {s.note && <dd className="is-note">{s.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

/** The project chapter opener: a number, the project, and the one idea it shows. */
function Chapter({ id, n, name, idea, children }: { id: string; n: number; name: string; idea: string; children: React.ReactNode }) {
  return (
    <Block id={id} label={`${pad(n)} · ${name}`} heading={idea}>
      {children}
    </Block>
  );
}

/* ── Context ─────────────────────────────────────────────────────────── */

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
          {HRB_INDEX.filter((p) => p.status !== "Coming soon").map((p) => (
            <li key={p.name}>{p.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── Process ─────────────────────────────────────────────────────────── */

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

/** One real schedule, October 5 to 15, drawn as bars. */
function Timeline() {
  const days = Array.from({ length: 11 }, (_, i) => i + 5);
  return (
    <div className="hb-gantt" role="table" aria-label="Tax Identity Shield schedule, October 5 to 15">
      <div className="hb-gantt-row hb-gantt-days" role="row">
        <span role="columnheader">October</span>
        <div>
          {days.map((d) => (
            <span key={d} role="columnheader">
              {d}
            </span>
          ))}
        </div>
      </div>
      {HRB_TIMELINE.map((t) => (
        <div key={t.task} className="hb-gantt-row" role="row">
          <span role="rowheader">{t.task}</span>
          <div className="hb-gantt-track" role="cell">
            <i
              className={t.mine ? "is-mine" : undefined}
              style={{ left: `${((t.from - 5) / 11) * 100}%`, width: `${((t.to - t.from + 1) / 11) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── 01 Small business ───────────────────────────────────────────────── */

function Pillars() {
  return (
    <div className="hb-pillars">
      <p className="hb-pillars-top">
        <span>The constant</span>
        Applied expertise
      </p>
      <div className="hb-pillars-row">
        {SMB.pillars.map((p) => (
          <div key={p.n} className="hb-card">
            <p className="hb-k">{p.n}</p>
            <strong>{p.name}</strong>
            <p>{p.use}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pick a moment and the marquee changes with it. */
function SeasonPicker() {
  const [at, setAt] = useState(0);
  const s = SEASONS[at];
  const n = SEASONS.length;
  const touch = useRef<number | null>(null);
  const go = (d: number) => setAt((v) => Math.min(n - 1, Math.max(0, v + d)));
  return (
    <div className="hb-season">
      {/* Phones: one moment at a time, stepped or swiped, with the year as a track. */}
      <div className="hb-season-m">
        <div className="hb-season-m-head">
          <div aria-live="polite">
            <strong>
              {s.name}
              {at === 0 && <em className="hb-live">Live</em>}
            </strong>
            <span>{s.when} · {at + 1} of {n}</span>
          </div>
          <button type="button" className="hb-season-step" onClick={() => go(-1)} disabled={at === 0} aria-label="Previous moment">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3.5 5.5 8l4.5 4.5" /></svg>
          </button>
          <button type="button" className="hb-season-step" onClick={() => go(1)} disabled={at === n - 1} aria-label="Next moment">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M6 3.5 10.5 8 6 12.5" /></svg>
          </button>
        </div>
        <div className="hb-season-track">
          {SEASONS.map((x, i) => (
            <button key={x.key} type="button" aria-label={x.name} aria-current={i === at} className={i === at ? "is-on" : i < at ? "is-past" : undefined} onClick={() => setAt(i)} />
          ))}
        </div>
      </div>
      <div className="hb-season-tabs" role="tablist" aria-label="Seasonal moments">
        {SEASONS.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={i === at} className={i === at ? "is-on" : undefined} onClick={() => setAt(i)}>
            <strong>
              {x.name}
              {i === 0 && <em className="hb-live">Live</em>}
            </strong>
            <span>{x.when}</span>
          </button>
        ))}
      </div>
      <div
        className="hb-season-card"
        key={s.key}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 44) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="hb-marquee">
          <p className="hb-marquee-eyebrow">{s.theme}</p>
          <p className="hb-marquee-head">{s.headline}</p>
          <p className="hb-marquee-sub">{s.support}</p>
          <span className="hb-marquee-cta">{s.cta}</span>
        </div>
        <dl className="hb-season-meta">
          <div>
            <dt>Lead pillar</dt>
            <dd>{s.lead}</dd>
          </div>
          <div>
            <dt>What owners are dealing with</dt>
            <dd>{s.insight}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function Audiences() {
  return (
    <div className="hb-aud">
      {AUDIENCES.map((a) => (
        <div key={a.name} className="hb-card">
          <p className="hb-k">{a.tag}</p>
          <strong>{a.name}</strong>
          <p className="hb-aud-stats">
            {a.stats.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </p>
          <p>{a.mindset}</p>
          <p className="hb-aud-lead">
            Lead order <b>{a.lead}</b>
          </p>
          <blockquote>{a.message}</blockquote>
        </div>
      ))}
    </div>
  );
}

function Library() {
  const total = LIBRARY.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="hb-lib">
      <p className="hb-lib-count">
        <b>{total}</b> marquees
      </p>
      <div className="hb-lib-groups">
        {LIBRARY.map((g) => (
          <div key={g.group}>
            <p className="hb-k">{g.group}</p>
            <ul>
              {g.items.map((it) => (
                <li key={it}>
                  <i />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tests() {
  return (
    <div className="hb-tests">
      {TESTS.map((t) => (
        <div key={t.name} className="hb-card">
          <p className="hb-k">{t.name}</p>
          <p>{t.q}</p>
          <p className={`hb-test-result${t.result === "→" ? " is-flat" : ""}`}>
            <b aria-hidden>{t.result}</b>
            {t.verdict}
          </p>
          <p className="hb-test-note">{t.note}</p>
        </div>
      ))}
    </div>
  );
}

/* ── 03 Tax Identity Shield ──────────────────────────────────────────── */

function Clicks() {
  return (
    <div className="hb-bars">
      {TIS.clicks.map((c, i) => (
        <div key={i} className={`hb-bar${i === 0 ? " is-top" : ""}`}>
          <p>
            <strong>{c.label}</strong>
            <span>{c.where}</span>
          </p>
          <div className="hb-bar-track">
            <i style={{ width: `${c.v}%` }} />
          </div>
        </div>
      ))}
      <p className="hb-bars-note">The first bar equals the next four combined.</p>
    </div>
  );
}

function Decisions({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="hb-decisions">
      {items.map((d, i) => (
        <li key={d.title}>
          <span>{pad(i + 1)}</span>
          <strong>{d.title}</strong>
          <p>{d.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ── 02 AI pages ─────────────────────────────────────────────────────── */

function AiFlows() {
  return (
    <div className="hb-ai">
      <div className="hb-card">
        <p className="hb-k">ChatGPT</p>
        <strong>Install once, then ask by name</strong>
        <ol>
          {AI.chatgpt.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
      <div className="hb-card">
        <p className="hb-k">Gemini</p>
        <strong>Nothing to install, so the wording does the work</strong>
        <ol>
          {AI.gemini.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
      <div className="hb-ai-jobs">
        {AI.jobs.map((j) => (
          <p key={j.ask}>
            <span className="hb-ai-ask">{j.ask}</span>
            <span className="hb-ai-arrow" aria-hidden>
              →
            </span>
            <span>{j.result}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/* ── Shipped ─────────────────────────────────────────────────────────── */

function Index() {
  return (
    <ul className="hb-index">
      {HRB_INDEX.map((p) => {
        const inner = (
          <>
            <strong>{p.name}</strong>
            <span>{p.kind}</span>
            <em className={p.status === "Live" ? "is-live" : undefined}>{p.status}</em>
            {p.body && <p>{p.body}</p>}
          </>
        );
        return (
          <li key={p.name} className={p.body ? "is-wide" : undefined}>
            {p.href ? (
              <a href={p.href} target="_blank" rel="noreferrer">
                {inner}
              </a>
            ) : (
              <div>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function HRBlockContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";
  const team = HRB.columns.find((c) => c.label === "Who I work with")!.items;
  const tools = HRB.columns.find((c) => c.label === "Tools")!.items;

  const body = (
    <CasePage accent={HRB_ACCENT}>
      <CaseHeader
        icon={
          <svg viewBox="0 0 56 56" aria-label="H&R Block" style={{ display: "block", width: "100%", height: "100%", fill: HRB_ACCENT }}>
            <path d={LOGO} />
          </svg>
        }
        year={`Now · ${HRB.role}`}
        title="Designing hrblock.com, one reason at a time"
        summary="Four pages, one process, and a different reason behind each."
        lede={HRB.intro}
        facts={[
          { label: "Role", lines: [HRB.role] },
          { label: "Who I work with", lines: team },
          { label: "Tools", lines: tools },
        ]}
      >
        <Panel flush>
          <Shot src="smb-marquee.webp" alt="The small business services page on hrblock.com: a marquee about getting your books in order, above four service tiles." w={1920} h={1260} eager />
        </Panel>
        <Fig n={1}>The small business services page, live, with the pre-season marquee as owners gear up for tax season. The marquee changes with the season; everything under it stays put.</Fig>
      </CaseHeader>

      {/* ── Context ── */}
      <Block
        id="context"
        label="Context"
        heading="I design the pages people land on before they file"
        media={
          <>
            <Stats items={HRB_STATS} />
            <div style={{ marginTop: 8 }}>
              <Panel>
                <RoleSheet />
              </Panel>
            </div>
          </>
        }
      >
        <p>hrblock.com is where people decide whether to file with H&amp;R Block. I work on the pages between a search and a sign-in: service pages, product pages, campaign launches, and a new way to reach H&amp;R Block from inside AI assistants.</p>
        <p>Each page has to hold up through tax season and the rest of the year, on phones and desktops, inside a component library that writers and authors share with me.</p>
        <p>The four below each had a different reason behind them. One has to change with the calendar, one has to explain something nobody has seen yet, one has to follow what people click, and one has to be reused next year.</p>
      </Block>

      {/* ── 01 Small business ── */}
      <Chapter id="small-business" n={1} name="Small business services" idea="One page has to do two jobs at once">
        <p>This is H&amp;R Block&apos;s front door for small business owners. It has to win seasonal tax searches and also show the year-round side of the business: bookkeeping, payroll and formation.</p>
        <p>
          <strong>The reason: timing.</strong> What an owner needs in January isn&apos;t what they need in July.
        </p>
      </Chapter>
      <section className="ck-block hb-sub">
        <p className="ck-label">What the data said going in</p>
        <Stats items={SMB.metrics} />
        <p className="ck-text hb-after">Most visitors arrive from a paid search, on a phone, looking for tax help. Only a quarter scroll far enough to see the product cards, so the marquee has to carry the message for the season.</p>
        <div className="ck-media">
          <PanelRow split={[1, 1]}>
            <Panel>
              <Phone src="smb-phone-marquee.webp" alt="The small business services marquee on a phone." w={780} h={1650} />
            </Panel>
            <Panel>
              <Phone src="smb-phone-chiclets.webp" alt="The four service tiles under the marquee on a phone: small business taxes, bookkeeping, payroll and business formation." w={780} h={1010} />
            </Panel>
          </PanelRow>
          <Fig n={2}>The page on a phone, where two thirds of visitors are. The four tiles under the marquee are the chiclets that won their test.</Fig>
        </div>
      </section>
      <Block
        label="The message"
        heading="Applied expertise stays. The lead pillar changes."
        media={
          <>
            <Panel>
              <Pillars />
            </Panel>
            <Fig n={3}>The three pillars from this year&apos;s messaging framework. Every marquee leads with one.</Fig>
          </>
        }
      >
        <p>The messaging framework gives every page one idea, applied expertise, and three ways to prove it. I used the pillars as the rule for which message goes first, and when.</p>
      </Block>
      <Block
        label="The library"
        heading="Five moments, not one season"
        media={
          <>
            <Panel>
              <SeasonPicker />
            </Panel>
            <Fig n={4}>Pick a moment. The marquee, its lead pillar and its button change with the calendar.</Fig>
          </>
        }
      >
        <p>Instead of one tax season hero, I mapped the year into five moments, each with its own deadline, mindset and message. Near a deadline the page leads with expertise. Outside of one, it leads with year-round help.</p>
      </Block>
      <Block
        label="The audiences"
        heading="Two audiences, two lead orders"
        media={
          <>
            <Audiences />
            <Fig n={5}>The same three pillars, ordered differently for each audience.</Fig>
            <div style={{ marginTop: 36 }}>
              <Framed src="smb-gig-band.webp" alt="A band on the live page: Multiple income streams? No problem. From full-time work to part-time gigs, we've seen it all." w={1600} h={205} />
              <Fig n={6}>On the live page, the band under the tiles talks to gig workers directly.</Fig>
            </div>
          </>
        }
      >
        <p>Rising small businesses are the campaign&apos;s focus. Gig workers are the biggest segment and the most price sensitive. Same pillars, different order.</p>
      </Block>
      <Block
        label="The system"
        heading="Sixteen marquees, one page that stays still"
        media={
          <>
            <Panel>
              <Library />
            </Panel>
            <Fig n={7}>The full marquee library, grouped by job.</Fig>
            <div style={{ marginTop: 36 }}>
              <Panel flush>
                <Shot src="smb-figma.webp" alt="The Figma file: the full small business page on the left, then every marquee laid out by season, pillar and personalization, each with its desktop and phone version." w={1610} h={645} />
              </Panel>
              <Fig n={8}>The Figma file. The page on the left, then every marquee laid out by season, with desktop and phone side by side.</Fig>
            </div>
          </>
        }
      >
        <p>The brief called for seasonal, pillar, deadline, service and returning-client marquees. I designed all sixteen. They share one layout on purpose: the imagery changes to fit each season and pillar, and a UX writer owns the copy.</p>
        <p>Only the marquee swaps. Everything under it stays put, which keeps the page strong for search and clean for testing.</p>
      </Block>
      <Block
        label="Workshopped with the team"
        heading="The logo found its place as an eyebrow"
        media={
          <>
            <PanelRow split={[1, 1]}>
              <Panel>
                <div className="hb-eyebrow">
                  <Shot src="smb-eyebrow.webp" alt="Close-up of the live marquee: the H&R Block Small Business logo sits as an eyebrow above the headline." w={1160} h={780} />
                </div>
              </Panel>
              <Panel>
                <div className="hb-eyebrow-diagram" aria-hidden>
                  <i className="is-logo" />
                  <i className="is-h1" />
                  <i className="is-h1 is-short" />
                  <i className="is-p" />
                  <i className="is-p" />
                  <i className="is-btn" />
                </div>
              </Panel>
            </PanelRow>
            <Fig n={9}>The small business logo above the headline, on every marquee in the library.</Fig>
          </>
        }
      >
        <p>We needed a way to get the H&amp;R Block Small Business logo into the marquee. My first version put it somewhere else on the page. The design team pushed back, and we worked through options together until we landed on using the logo as an eyebrow above the headline.</p>
        <p>It wasn&apos;t my idea alone, and it came out better for that. Because it&apos;s part of the shared layout, every one of the sixteen marquees carries it the same way.</p>
      </Block>
      <Block
        label="Testing"
        heading="Built to be tested in the off season"
        media={
          <>
            <Tests />
            <Fig n={10}>Four tests the team ran in 2026, before I joined. Their results shaped the brief.</Fig>
          </>
        }
      >
        <p>H&amp;R Block runs A/B tests in the off season. I joined for the busy season, so I haven&apos;t run one yet. These earlier tests from the team decided a lot of what the new library does.</p>
        <p>Because the page under the marquee doesn&apos;t move, any marquee can be tested against another. I&apos;ve sat in on the planning for this off season&apos;s tests, and results on these pages should come in by summer.</p>
      </Block>

      {/* ── 02 AI pages ── */}
      <Chapter id="ai-pages" n={2} name="ChatGPT and Gemini" idea="Explaining a front door nobody has seen yet">
        <p>H&amp;R Block now answers inside ChatGPT and Gemini, through an MCP server that lets AI assistants use its tools. People can book an appointment or estimate a refund without visiting the site.</p>
        <p>
          <strong>The reason: plain language.</strong> Almost nobody knows what that is, so the landing pages have to explain it and walk people through it.
        </p>
      </Chapter>
      <Block
        label="The problem"
        heading="Two assistants, two ways in"
        media={
          <>
            <Panel>
              <AiFlows />
            </Panel>
            <Fig n={11}>ChatGPT needs a plugin, and Gemini needs the right words. The two pages teach different things.</Fig>
          </>
        }
      >
        <p>In ChatGPT, people have to connect H&amp;R Block&apos;s plugin before they can do anything. After that, everything happens in the chat. Gemini has no plugin at all: you ask about your refund, and the suggestion should offer to estimate it with H&amp;R Block.</p>
        <p>So the ChatGPT page has to teach a setup, and the Gemini page only has to show what to say.</p>
      </Block>
      <Block
        label="ChatGPT"
        heading="Show the chat before asking anyone to connect"
        media={
          <>
            <PanelRow split={[2.3, 1]}>
              <Panel flush>
                <Shot src="ai-chatgpt-can-do.webp" alt="The ChatGPT landing page's What you can do section: laptop mockups of estimating a tax refund and scheduling an appointment inside ChatGPT." w={1920} h={1575} />
              </Panel>
              <Tall src="ai-chatgpt-mobile.webp" alt="The same section on a phone, with phone mockups of the refund estimate and appointment details." w={760} h={3790} />
            </PanelRow>
            <Fig n={12}>Laptop mockups on desktop, phone mockups on mobile, built from UI in our ChatGPT experience mockups.</Fig>
            <div style={{ marginTop: 36 }}>
              <Panel flush>
                <Shot src="ai-chatgpt-connect.webp" alt="How to connect the plugin, in three steps: open ChatGPT and go to Plugins, find and add H&R Block, put it to work. Each step has a custom UI overlay." w={1920} h={1120} />
              </Panel>
              <Fig n={13}>Three custom UI overlays, one per step, so connecting the plugin needs no reading.</Fig>
            </div>
          </>
        }
      >
        <p>Most people have never connected anything to ChatGPT, and almost nobody knows what an MCP is. So the page opens with what you can actually do. I pulled UI from our ChatGPT experience mockups to show estimating a refund and scheduling an appointment, on a laptop for desktop and a phone for mobile.</p>
        <p>Then it teaches the setup. I designed custom UI overlays for each of the three steps, so the instructions are something you can see instead of a list to follow. The FAQs answer the rest, including what MCP means.</p>
      </Block>
      <Block
        label="Gemini"
        heading="No setup, so the page shows the words to type"
        media={
          <>
            <PanelRow split={[2.3, 1]}>
              <Panel flush>
                <Shot src="ai-gemini-can-do.webp" alt="The Gemini landing page's What you can do section: a prompt card reading Estimate my refund with H&R Block, over a photo of a man at a laptop." w={1920} h={1083} />
              </Panel>
              <Tall src="ai-gemini-mobile.webp" alt="The Gemini page on a phone, with the same prompt card." w={760} h={2600} />
            </PanelRow>
            <Fig n={14}>A Gemini prompt, drawn as UI, with the request already typed.</Fig>
            <div className="hb-status">
              <span>Status</span>
              {AI.status}
            </div>
          </>
        }
      >
        <p>There&apos;s nothing to install for Gemini, so there&apos;s nothing to teach step by step. I designed one UI element instead: a Gemini chat with the prompt already typed. Seeing the words is the whole instruction.</p>
        <p>Success for both pages is measured off the site: engagement inside the assistants, traffic that comes back from them, and tax starts.</p>
      </Block>

      {/* ── 03 Tax Identity Shield ── */}
      <Chapter id="identity-shield" n={3} name="Tax Identity Shield" idea="Let what people click decide the layout">
        <p>Tax Identity Shield is H&amp;R Block&apos;s identity protection add-on. The page wasn&apos;t broken, but people were using it differently than it was laid out.</p>
        <p>
          <strong>The reason: behavior.</strong> The analytics showed where people actually went.
        </p>
      </Chapter>
      <section className="ck-block hb-sub">
        <p className="ck-label">What the data said going in</p>
        <Stats items={TIS.metrics} />
        <div className="ck-media">
          <Panel>
            <Phone src="tis-phone-marquee.webp" alt="The Tax Identity Shield marquee on a phone, with the price line and the Continue to MyBlock button above the fold." w={780} h={1440} />
          </Panel>
          <Fig n={15}>Close to half of visits are on phones, so the phone layout got the same care. Here the price and Continue to MyBlock both sit above the fold.</Fig>
        </div>
      </section>
      <Block
        label="What people clicked"
        heading="The action people wanted sat below the marquee"
        media={
          <>
            <Panel>
              <Clicks />
            </Panel>
            <Fig n={16}>Clicks on the old page, top six. Relative, from the analytics readout.</Fig>
          </>
        }
      >
        <p>The marquee had two buttons that almost nobody used. The button people did use sat just under it. The next most popular clicks were all FAQs, at the very bottom.</p>
      </Block>
      <Block
        label="What I decided"
        heading="Six changes, each one traced to the brief"
        media={
          <>
            <Framed src="tis-marquee-figma.webp" alt="The refreshed Tax Identity Shield marquee from the Figma file: Keep your refund and identity safe, a price line, and a Continue to MyBlock button." w={1920} h={892} />
            <Fig n={17}>The refreshed marquee, from my Figma file. Continue to MyBlock now leads, with the price right above it.</Fig>
            <Decisions items={TIS.decisions} />
            <div style={{ marginTop: 56 }}>
              <Panel flush>
                <Shot src="tis-risks-figma.webp" alt="From the Figma file, a band halfway down the page: a couple on a couch, with the heading Know the risks of identity theft." w={1920} h={482} />
              </Panel>
              <Fig n={18}>Halfway down the page, new imagery replaces the photo the go-to-market team wanted gone.</Fig>
            </div>
          </>
        }
      >
        <p>I moved the button people used into the marquee, pulled answers out of the FAQs, and added a price in the wording legal approved.</p>
      </Block>

      {/* ── 04 Fund Her Future ── */}
      <Chapter id="fund-her-future" n={4} name="Fund Her Future" idea="Built for next year's winners, too">
        <p>Fund Her Future is H&amp;R Block&apos;s grant program for women-owned small businesses. Every year a new class wins, and the page has to announce them.</p>
        <p>
          <strong>The reason: reuse.</strong> This happens every year, so the work should carry over.
        </p>
      </Chapter>
      <section className="ck-block hb-sub">
        <p className="ck-label">The announcement</p>
        <Stats items={FHF.metrics} />
        <div className="ck-media">
          <Panel flush>
            <Shot src="fhf-prize.webp" alt="The prize section: Four recipients will each receive $45K, beside a photo of two business owners." w={1920} h={773} />
          </Panel>
          <Fig n={19}>The prize, said plainly, right under the winners.</Fig>
        </div>
      </section>
      <Block
        label="What I decided"
        heading="A recipient component that the next class drops into"
        media={
          <>
            <Panel flush>
              <Shot src="fhf-winners.webp" alt="The Fund Her Future page announcing the 2026 grant recipients, with four portraits and business names." w={1920} h={1220} />
            </Panel>
            <Fig n={20}>The winners announcement now leads the landing page.</Fig>
            <div style={{ marginTop: 36 }}>
              <Panel>
                <div className="hb-recip">
                  <Shot src="fhf-recipients-row.webp" alt="The 2026 recipient cards: portrait, owner, business name, and links." w={1920} h={1196} />
                </div>
              </Panel>
              <Fig n={21}>The new 2026 recipient component on the recipients page. Next year&apos;s class gets the same cards.</Fig>
            </div>
            <ul className="hb-list">
              {FHF.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </>
        }
      >
        <p>The brief was to refresh the marquee, add a winners section and reorder the page around it. There was no grand prize this year, so four equal cards replaced the usual hero winner.</p>
        <p>Writers own the copy and authors assemble pages in AEM, so I added a recipient component to the library instead of a one-off layout.</p>
      </Block>

      {/* ── Process ── */}
      <Block
        id="process"
        label="Process"
        heading="Four reasons, the same steps"
        media={
          <>
            <Panel>
              <Flow />
            </Panel>
            <Fig n={22}>I lead design and lockdown, and work alongside everyone else.</Fig>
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
            <div style={{ marginTop: 56 }}>
              <Panel>
                <Timeline />
              </Panel>
              <Fig n={23}>A real schedule. Tax Identity Shield went from kickoff to approval in ten days, October 5 to 15.</Fig>
            </div>
          </>
        }
      >
        <p>Every one of those pages started as a PM&apos;s brief and ended as a locked file the authors build in AEM. That part is the same every time, so here it is once.</p>
      </Block>

      {/* ── Learning ── */}
      <Block
        id="learning"
        label="What's been hard"
        heading="Learning taxes from a blank slate"
        media={
          <>
            <Panel flush>
              <Shot src="smb-file-options.webp" alt="Two product cards on the small business page: Let a tax pro file for you, and File your taxes online." w={1920} h={1647} />
            </Panel>
            <Fig n={24}>A tax pro or do it yourself, as the small business page puts it. I had to learn what each one includes before I could design for it.</Fig>
          </>
        }
      >
        <p>H&amp;R Block has been around a long time and offers a lot. I&apos;m young, and I&apos;d never done my taxes with H&amp;R Block, so a lot of the language was new to me.</p>
        <p>I didn&apos;t know what DIY meant here until I worked on DIY products: people file on their own through H&amp;R Block, and can add a tax pro review online. Every project has come with some of that, the services, the lingo, the way tax season shapes everything.</p>
        <p>It turns out to be useful. Most people landing on these pages don&apos;t know the lingo either, so I&apos;m designing from the same place they start.</p>
      </Block>

      {/* ── Shipped ── */}
      <Block
        id="shipped"
        label="Everything so far"
        heading="What I've designed at H&R Block"
        media={<Index />}
      >
        <p>Four are live. The rest are designed and locked, waiting on authoring or on other teams.</p>
      </Block>

      <Block label="Currently" heading="Getting ready for the off season">
        <p>Tax season is when pages ship. The off season is when they get tested. I&apos;ve been sitting in on planning for this year&apos;s A/B tests, and by summer there should be real data on the pages above. I&apos;m looking forward to running my first one.</p>
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{`
        /* The H&R Block mark is a sharp square; don't round it. */
        .ck-icon.ck-icon { border-radius: 0; }
        .hb-fig { margin-right: 8px; color: var(--ck-ink); font-weight: 500; }
        .hb-k { margin: 0 0 8px; font-size: 13px; color: var(--ck-label); }
        .ck-panel img { max-width: 100%; height: auto; }
        .hb-sub { margin-top: 64px; }
        /* The kit's .ck-text zeroes margins, so these need the extra weight. */
        .hb-sub > .ck-label { margin-bottom: 14px; }
        .hb-stats + .ck-text.hb-after { margin-top: 36px; }
        .hb-stats + .ck-media { margin-top: 40px; }

        /* Stats */
        .hb-stats { display: grid; gap: 8px; margin: 0; }
        .hb-stats > div { padding: 24px 22px; border-radius: 12px; background: var(--ck-panel); }
        .hb-stats dt { font-size: 34px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; color: var(--ck-ink); font-variant-numeric: tabular-nums; }
        .hb-stats dd { margin: 8px 0 0; font-size: 14px; line-height: 1.45; color: var(--ck-body); }
        .hb-stats dd.is-note { margin-top: 4px; font-size: 13px; color: var(--ck-label); }

        /* Cards, shared */
        .hb-card { padding: 24px; border-radius: 12px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
        .hb-card strong { display: block; font-size: 17px; font-weight: 500; line-height: 1.35; color: var(--ck-ink); }
        .hb-card p { margin: 8px 0 0; font-size: 14.5px; line-height: 1.55; color: var(--ck-body); }

        /* Role sheet */
        .hb-sheet { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; width: min(640px, 100%); padding: 28px 32px; border-radius: 14px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
        .hb-sheet .hb-k { margin-bottom: 12px; }
        .hb-sheet ul { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
        .hb-sheet li { display: flex; align-items: baseline; gap: 10px; font-size: 15px; line-height: 1.4; color: var(--ck-ink); }
        .hb-sheet li::before { content: ""; flex: none; width: 8px; height: 1px; background: #B5B0AB; transform: translateY(-4px); }
        .hb-sheet .is-shipped li::before { width: 6px; height: 6px; border-radius: 1px; background: ${HRB_ACCENT}; transform: translateY(-1px); }

        /* Flow */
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
        .hb-steps span, .hb-decisions span { display: block; margin-bottom: 8px; font-size: 13px; color: var(--ck-label); font-variant-numeric: tabular-nums; }
        .hb-steps strong, .hb-decisions strong { display: block; margin-bottom: 4px; font-size: 16px; font-weight: 500; color: var(--ck-ink); }
        .hb-steps p, .hb-decisions p { margin: 0; font-size: 15px; line-height: 1.55; color: var(--ck-body); }
        .hb-steps .is-with { margin-top: 8px; font-size: 13px; color: var(--ck-label); }

        /* Timeline */
        .hb-gantt { width: min(760px, 100%); display: grid; gap: 10px; }
        .hb-gantt-days, .hb-gantt-row { display: grid; grid-template-columns: 180px minmax(0, 1fr); align-items: center; gap: 16px; }
        .hb-gantt-days > div { display: grid; grid-template-columns: repeat(11, minmax(0, 1fr)); font-size: 12px; color: var(--ck-label); font-variant-numeric: tabular-nums; text-align: center; }
        .hb-gantt .hb-gantt-days > span { font-size: 12px; color: var(--ck-label); }
        .hb-gantt-row > span { font-size: 14px; color: var(--ck-body); }
        .hb-gantt-track { position: relative; height: 22px; border-radius: 6px; background: #EFEDEA; }
        .hb-gantt-track i { position: absolute; top: 0; bottom: 0; border-radius: 6px; background: #B5B0AB; }
        .hb-gantt-track i.is-mine { background: ${HRB_ACCENT}; }

        /* Pillars */
        .hb-pillars { width: min(820px, 100%); }
        .hb-pillars-top { display: flex; align-items: baseline; justify-content: center; gap: 12px; margin: 0 0 24px; font-size: 22px; font-weight: 500; color: var(--ck-ink); }
        .hb-pillars-top span { font-size: 13px; font-weight: 400; color: var(--ck-label); }
        .hb-pillars-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
        .hb-pillars-row .hb-k { color: ${HRB_ACCENT}; font-weight: 500; }

        /* Season picker */
        .hb-season { width: min(820px, 100%); }
        .hb-season-tabs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 12px; background: #EFEDEA; }
        .hb-season-tabs button { display: grid; gap: 2px; padding: 10px 8px; border: 0; border-radius: 9px; background: transparent; text-align: left; cursor: pointer; font: inherit; transition: background-color 160ms cubic-bezier(0.23,1,0.32,1), transform 160ms cubic-bezier(0.23,1,0.32,1); }
        .hb-season-tabs button:active { transform: scale(0.97); }
        .hb-season-tabs button strong { font-size: 13.5px; font-weight: 500; color: var(--ck-body); }
        .hb-season-tabs button span { font-size: 12px; color: var(--ck-label); }
        .hb-season-tabs button.is-on { background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.06); }
        .hb-season-tabs button.is-on strong { color: var(--ck-ink); }
        .hb-season-tabs button:focus-visible { outline: 2px solid ${HRB_ACCENT}; outline-offset: 2px; }
        @media (hover: hover) { .hb-season-tabs button:not(.is-on):hover { background: rgba(255,255,255,0.55); } }
        .hb-season-card { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 24px; margin-top: 16px; animation: hb-in 220ms cubic-bezier(0.23,1,0.32,1); }
        @keyframes hb-in { from { opacity: 0; transform: translateY(4px); } }
        @media (prefers-reduced-motion: reduce) { .hb-season-card { animation: none; } }
        .hb-marquee { display: grid; align-content: center; min-height: 240px; padding: 32px; border-radius: 12px; background: #0C3B1F; color: #fff; }
        .hb-marquee-eyebrow { margin: 0 0 12px; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #7CE495; }
        .hb-marquee-head { margin: 0; font-size: 26px; font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; }
        .hb-marquee-sub { margin: 10px 0 0; font-size: 15px; color: rgba(255,255,255,0.75); }
        .hb-marquee-cta { justify-self: start; margin-top: 22px; padding: 10px 16px; border-radius: 999px; background: ${HRB_ACCENT}; font-size: 14px; font-weight: 500; }
        .hb-season-meta { display: grid; align-content: center; gap: 20px; margin: 0; }
        .hb-season-meta dt { font-size: 13px; color: var(--ck-label); }
        .hb-season-meta dd { margin: 4px 0 0; font-size: 15px; line-height: 1.55; color: var(--ck-ink); }
        .hb-season-m { display: none; }
        .hb-season-m-head { display: flex; align-items: center; gap: 8px; }
        .hb-season-m-head > div { display: grid; gap: 2px; flex: 1; min-width: 0; }
        .hb-season-m-head strong { display: flex; align-items: center; gap: 8px; font-size: 17px; font-weight: 500; color: var(--ck-ink); }
        .hb-season-m-head span { font-size: 13px; color: var(--ck-label); font-variant-numeric: tabular-nums; }
        .hb-season-step { display: grid; place-items: center; width: 40px; height: 40px; flex: none; padding: 0; border: 0; border-radius: 50%; background: #fff; color: var(--ck-ink); cursor: pointer; box-shadow: 0 1px 2px rgba(23,23,23,0.08), 0 4px 12px -6px rgba(23,23,23,0.2); transition: transform 160ms cubic-bezier(0.23,1,0.32,1), opacity 160ms ease; }
        .hb-season-step svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .hb-season-step:active { transform: scale(0.94); }
        .hb-season-step:disabled { opacity: 0.35; cursor: default; transform: none; }
        .hb-season-track { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; margin-top: 14px; }
        .hb-season-track button { position: relative; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }
        .hb-season-track button::before { content: ""; position: absolute; left: 0; right: 0; top: 10px; height: 4px; border-radius: 2px; background: rgba(23,23,23,0.1); transition: background-color 200ms cubic-bezier(0.23,1,0.32,1); }
        .hb-season-track button.is-past::before { background: rgba(23,23,23,0.28); }
        .hb-season-track button.is-on::before { background: ${HRB_ACCENT}; }

        /* Audiences */
        .hb-aud { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .hb-aud .hb-card { box-shadow: none; background: var(--ck-panel); padding: 28px; }
        .hb-aud-stats { display: flex; flex-wrap: wrap; gap: 6px; }
        .hb-aud-stats span { padding: 3px 10px; border-radius: 999px; background: #fff; font-size: 12.5px; color: var(--ck-ink); }
        .hb-aud-lead b { margin-left: 6px; font-weight: 500; color: ${HRB_ACCENT}; }
        .hb-aud blockquote { margin: 16px 0 0; padding-left: 14px; border-left: 2px solid ${HRB_ACCENT}; font-size: 15px; line-height: 1.55; color: var(--ck-ink); }

        /* Library */
        .hb-lib { width: min(820px, 100%); }
        .hb-lib-count { margin: 0 0 28px; font-size: 15px; color: var(--ck-label); text-align: center; }
        .hb-lib-count b { display: block; font-size: 56px; font-weight: 500; letter-spacing: -0.03em; line-height: 1; color: var(--ck-ink); }
        .hb-lib-groups { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
        .hb-lib ul { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
        .hb-lib li { display: flex; align-items: center; gap: 8px; padding: 10px; border-radius: 8px; background: #fff; font-size: 13px; line-height: 1.3; color: var(--ck-ink); box-shadow: 0 1px 2px rgba(23,23,23,0.05); }
        .hb-lib li i { flex: none; width: 14px; height: 9px; border-radius: 2px; background: #0C3B1F; }

        /* Tests */
        .hb-tests { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .hb-tests .hb-card { box-shadow: none; background: var(--ck-panel); }
        .hb-test-result { display: flex; align-items: baseline; gap: 10px; margin-top: 18px !important; color: var(--ck-ink) !important; }
        .hb-test-result b { font-size: 30px; font-weight: 500; letter-spacing: -0.02em; color: ${HRB_ACCENT}; }
        .hb-test-result.is-flat b { color: var(--ck-label); }
        .hb-test-note { font-size: 13px !important; color: var(--ck-label) !important; }

        /* Click bars */
        .hb-bars { display: grid; gap: 14px; width: min(720px, 100%); }
        .hb-bar { display: grid; grid-template-columns: 220px minmax(0, 1fr); align-items: center; gap: 16px; }
        .hb-bar p { margin: 0; display: grid; }
        .hb-bar strong { font-size: 14px; font-weight: 500; color: var(--ck-ink); }
        .hb-bar span { font-size: 12.5px; color: var(--ck-label); }
        .hb-bar-track { height: 14px; border-radius: 4px; background: #EFEDEA; overflow: hidden; }
        .hb-bar-track i { display: block; height: 100%; border-radius: 4px; background: #B5B0AB; }
        .hb-bar.is-top .hb-bar-track i { background: ${HRB_ACCENT}; }
        .hb-bars-note { margin: 6px 0 0; font-size: 13px; color: var(--ck-label); text-align: right; }

        .hb-decisions { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 32px; margin: 56px 0 0; padding: 0; list-style: none; }
        .hb-recip { width: min(780px, 100%); }
        .hb-recip img { border-radius: 8px; box-shadow: 0 1px 2px rgba(19,24,27,0.06), 0 12px 32px -18px rgba(19,24,27,0.25); }
        .ck-panel.hb-tall { position: relative; }
        .ck-panel.hb-tall > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; }
        .hb-live { margin-left: 6px; padding: 1px 6px; border-radius: 999px; background: ${HRB_ACCENT}; color: #fff; font-size: 10.5px; font-style: normal; font-weight: 500; vertical-align: 1px; }
        .hb-eyebrow { width: min(380px, 100%); border-radius: 8px; overflow: hidden; box-shadow: 0 1px 2px rgba(23,23,23,0.05), 0 12px 32px -18px rgba(23,23,23,0.2); }
        .hb-eyebrow img { display: block; width: 100%; height: auto; }
        .hb-eyebrow-diagram { display: grid; gap: 10px; width: min(300px, 100%); padding: 28px; border-radius: 10px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.05); }
        .hb-eyebrow-diagram i { display: block; height: 10px; border-radius: 3px; background: #E4E1DD; }
        .hb-eyebrow-diagram i.is-logo { width: 38%; height: 18px; margin-bottom: 6px; background: ${HRB_ACCENT}; }
        .hb-eyebrow-diagram i.is-h1 { height: 18px; background: #0C3B1F; }
        .hb-eyebrow-diagram i.is-short { width: 55%; }
        .hb-eyebrow-diagram i.is-btn { width: 46%; height: 26px; margin-top: 8px; border-radius: 999px; background: #0C3B1F; }
        .hb-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 32px; margin: 40px 0 0; padding: 0; list-style: none; }
        .hb-list li { display: flex; gap: 10px; font-size: 15px; line-height: 1.5; color: var(--ck-body); }
        .hb-list li::before { content: ""; flex: none; width: 6px; height: 6px; margin-top: 8px; border-radius: 1px; background: ${HRB_ACCENT}; }

        /* AI */
        .hb-ai { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; width: min(820px, 100%); }
        .hb-ai ol { display: grid; gap: 8px; margin: 16px 0 0; padding-left: 20px; font-size: 14.5px; line-height: 1.5; color: var(--ck-body); }
        .hb-ai-jobs { grid-column: 1 / -1; display: grid; gap: 8px; margin-top: 12px; }
        .hb-ai-jobs p { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 0; font-size: 14.5px; color: var(--ck-body); }
        .hb-ai-ask { padding: 8px 14px; border-radius: 14px 14px 4px 14px; background: #fff; color: var(--ck-ink); box-shadow: 0 1px 2px rgba(23,23,23,0.06); }
        .hb-ai-arrow { color: var(--ck-label); }
        .hb-status { display: flex; gap: 12px; margin-top: 28px; padding: 14px 18px; border-radius: 10px; background: #FFF7E8; font-size: 14.5px; color: #6B4E16; }
        .hb-status span { font-weight: 500; }

        /* Index */
        .hb-index { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
        .hb-index a, .hb-index div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; padding: 18px 20px; border-radius: 12px; background: var(--ck-panel); color: inherit; text-decoration: none; transition: background-color 160ms cubic-bezier(0.23,1,0.32,1); }
        @media (hover: hover) { .hb-index a:hover { background: #F0EFED; } }
        .hb-index strong { font-size: 15px; font-weight: 500; color: var(--ck-ink); }
        .hb-index span { grid-column: 1; font-size: 13.5px; color: var(--ck-label); }
        .hb-index em { grid-column: 2; grid-row: 1 / span 2; align-self: center; font-style: normal; font-size: 12.5px; color: var(--ck-label); }
        .hb-index em.is-live { color: ${HRB_ACCENT}; }
        .hb-index li.is-wide { grid-column: 1 / -1; }
        .hb-index p { grid-column: 1 / -1; margin: 10px 0 0; max-width: 640px; font-size: 14.5px; line-height: 1.55; color: var(--ck-body); }
        .hb-frame { width: 100%; border-radius: 10px; overflow: hidden; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.06), 0 18px 40px -22px rgba(23,23,23,0.22); }
        .hb-frame img { display: block; width: 100%; height: auto; }
        .hb-phone { width: min(260px, 100%); margin: 16px 0; border-radius: 22px; overflow: hidden; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.06), 0 18px 40px -20px rgba(23,23,23,0.28); }
        .hb-phone img { display: block; width: 100%; height: auto; }

        /* Four across gets tight once the shell is under ~1000px. */
        @media (max-width: 1180px) {
          .hb-stats > div { padding: 20px 18px; }
          .hb-stats dt { font-size: 30px; }
          .hb-stats dd { font-size: 13.5px; }
        }
        @media (max-width: 760px) {
          .hb-stats { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .hb-stats dt { font-size: 28px; }
          .hb-sheet { grid-template-columns: minmax(0, 1fr); gap: 28px; padding: 22px; }
          .hb-flow ol { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 28px; }
          .hb-flow-line { display: none; }
          .hb-steps, .hb-decisions, .hb-pillars-row, .hb-aud, .hb-tests, .hb-ai, .hb-index, .hb-list { grid-template-columns: minmax(0, 1fr); }
          .hb-steps, .hb-decisions { gap: 28px; }
          .hb-gantt-days, .hb-gantt-row { grid-template-columns: 110px minmax(0, 1fr); }
          .hb-gantt-row > span { font-size: 12.5px; }
          /* Every other day on phones, so the numbers have room. */
          .hb-gantt-days > div > *:nth-child(even) { visibility: hidden; }
          /* Status drops under the title instead of fighting it for width. */
          .hb-index a, .hb-index div { grid-template-columns: minmax(0, 1fr); padding: 16px 18px; }
          .hb-index em { grid-column: 1; grid-row: auto; justify-self: start; margin-top: 6px; padding: 2px 8px; border-radius: 999px; background: #fff; }
          .hb-season-tabs { display: none; }
          .hb-season-m { display: block; }
          .hb-season-card { grid-template-columns: minmax(0, 1fr); gap: 20px; margin-top: 12px; touch-action: pan-y; }
          .hb-marquee { min-height: 0; padding: 24px 22px; }
          .hb-marquee-head { font-size: 21px; }
          .hb-marquee-sub { font-size: 14px; }
          .hb-marquee-cta { margin-top: 18px; padding: 9px 14px; font-size: 13.5px; }
          .hb-lib-groups { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .hb-bar { grid-template-columns: minmax(0, 1fr); gap: 6px; }
          .ck-panel.hb-tall { aspect-ratio: 380 / 640; }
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
