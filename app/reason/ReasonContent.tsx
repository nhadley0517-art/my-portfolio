"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, Panel, PanelRow } from "@/components/case/kit";

/* Reason concept. Opens in the home page overlay like the other case
 * studies (from the More work deck), and still stands alone at /reason,
 * which stays out of search. */

export const REASON_SLUG = "reason";
export const REASON_SECTIONS = [
  { id: "overview", label: "What Reason is" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "before-after", label: "Before and after" },
  { id: "decisions", label: "Decisions" },
  { id: "learned", label: "Learnings" },
];

export const REASON_ACCENT = "#E8862A";
const SECTIONS = REASON_SECTIONS;
const ACCENT = REASON_ACCENT;
const A = "/reason-assets";
const PROTOTYPE = "/reason-prototype/index.html";

/** A screenshot. Small crops show at their real size so they stay sharp. */
function Shot({ src, alt, width, height, natural }: { src: string; alt: string; width: number; height: number; natural?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="rs-shot"
      style={natural ? { width, maxWidth: "100%", height: "auto" } : undefined}
    />
  );
}

/** A small label above a screenshot in a before and after pair. */
function Tag({ children }: { children: string }) {
  return <span className="rs-tag">{children}</span>;
}

/** The live prototype. It scales itself to the frame's width and reports its
 *  height; the frame takes that height, so it never scrolls. It's on this
 *  site, so the height is also read straight from the page inside, which
 *  lets the frame shrink as well as grow. */
function Prototype() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = (fallback?: number) => {
      let h: number | undefined;
      try {
        const page = el.contentDocument?.querySelector<HTMLElement>(".page");
        if (page) h = Math.ceil(page.getBoundingClientRect().height);
      } catch {}
      const next = h || fallback;
      if (next) setHeight(next);
    };
    const onMessage = (e: MessageEvent) => {
      if (e.source !== el.contentWindow || e.data?.type !== "reason-prototype-height") return;
      measure(Number(e.data.height) || undefined);
    };
    window.addEventListener("message", onMessage);
    // The frame may have finished loading before this listener was ready.
    const onLoad = () => measure();
    el.addEventListener("load", onLoad);
    measure();
    return () => {
      window.removeEventListener("message", onMessage);
      el.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <iframe
      ref={frame}
      src={PROTOTYPE}
      title="Live prototype of Reason's Activity panel, with a toggle between the current panel and my concept"
      scrolling="no"
      className="rs-frame"
      style={{ height: height ?? undefined }}
    />
  );
}

/** The whole app, labeled, with the part I redesigned called out. */
function AppMap() {
  const zones = [
    { n: "1", name: "Teammates", body: "Your AI teammates. Chief of Staff is the default.", cls: "is-side" },
    { n: "2", name: "The thread", body: "Where you give a teammate a task and it replies.", cls: "is-chat" },
    { n: "3", name: "Activity panel", body: "What the teammate is doing: its computer, threads, routines and files. This is the part I redesigned.", cls: "is-panel" },
  ];
  return (
    <div className="rs-map">
      <div className="rs-map-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${A}/01-current-default.webp`}
          width={1918}
          height={1079}
          loading="lazy"
          alt="Reason's full screen. Teammates on the left, a conversation with Chief of Staff in the middle, and the Activity panel on the right."
        />
        {zones.map((z) => (
          <span key={z.n} className={`rs-zone ${z.cls}`} aria-hidden>
            <b>{z.n}</b>
          </span>
        ))}
      </div>
      <ol className="rs-map-key">
        {zones.map((z) => (
          <li key={z.n} className={z.cls === "is-panel" ? "is-me" : undefined}>
            <b>{z.n}</b>
            <div>
              <strong>{z.name}</strong>
              <span>{z.body}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ReasonContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";
  const body = (
    <CasePage accent={ACCENT}>
      <CaseHeader
        year="2026"
        title="Reworking the Activity panel in Reason"
        summary="A small change to how threads live in the right panel, so you always know where you are and what you can do."
        facts={[
          { label: "Type", lines: ["Self-initiated concept"] },
          { label: "Product", lines: ["Reason"] },
          { label: "Role", lines: ["Product design and prototype"] },
          { label: "Built with", lines: ["HTML, CSS, JavaScript", "AI workflow"] },
        ]}
      >
        <Panel flush>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${A}/06-concept-full-screen.webp`}
            alt="My concept for Reason. The Activity panel on the right shows the computer card at the top, then a Sessions tree with Chief of Staff as the root and a thread called test selected underneath it, then Routines and the pages card."
            width={1146}
            height={715}
            fetchPriority="high"
          />
          <a href="#prototype" className="rs-try">
            Try the prototype
          </a>
        </Panel>
      </CaseHeader>

      {/* ── Overview ── */}
      <Block
        id="overview"
        label="What Reason is"
        heading="An AI teammate you hand work to"
        media={
          <>
            <Panel style={{ minHeight: 0, padding: 24 }}>
              <AppMap />
            </Panel>
            <Caption>Reason on the free plan. I only changed the panel on the right.</Caption>
          </>
        }
      >
        <p>
          Reason is a workspace where you give tasks to an AI teammate. The default teammate is called Chief of Staff. You ask for something in plain language, and it works on it in a thread, using a
          computer of its own.
        </p>
        <p>
          The Activity panel on the right is where you keep track of all that: the teammate&apos;s computer, its threads, its routines, and any files it makes. I used the free plan for a while, kept
          running into friction in that panel, and redesigned it.
        </p>
      </Block>

      {/* ── The problem ── */}
      <Block
        id="problem"
        label="The problem"
        heading="The panel reshuffles when you open a thread"
        media={
          <>
            <PanelRow>
              <Panel>
                <Tag>Default screen</Tag>
                <Shot
                  src={`${A}/01-panel-default.webp`}
                  width={566}
                  height={580}
                  alt="Reason's Activity panel on the default screen. Under the computer card sits a Chief of Staff card with a New thread row, then a Threads list with two threads, then Routines and the pages card."
                />
              </Panel>
              <Panel>
                <Tag>After opening a thread</Tag>
                <Shot
                  src={`${A}/02-panel-thread.webp`}
                  width={566}
                  height={580}
                  alt="The same panel after opening a thread. The Chief of Staff card is gone. In its place is a New thread card with a Back to Chief of Staff row, and the Threads list now says No threads yet."
                />
              </Panel>
            </PanelRow>
            <Caption>The same panel, cropped from the full screen, before and after I opened a thread.</Caption>
          </>
        }
      >
        <p>On the default screen, the Chief of Staff card sits under the computer. Open a thread and that whole card is swapped for a thread card. Same panel, different layout.</p>
      </Block>

      <Block
        label="The problem"
        heading="The way home moves"
        media={
          <>
            <Panel>
              <Shot
                natural
                src={`${A}/04-current-thread-card.webp`}
                width={562}
                height={96}
                alt="Close up of the thread card. A New thread row with the owner's name, and under it a Back to Chief of Staff row with a small left arrow."
              />
            </Panel>
            <Caption>The thread card that takes the teammate&apos;s place.</Caption>
          </>
        }
      >
        <p>
          The only way back is a small &ldquo;Back to Chief of Staff&rdquo; row that appears where the teammate used to be. Everything had just shifted, so it took me a second to find it.
        </p>
      </Block>

      <Block
        label="The problem"
        heading="Thread actions are out of reach"
        media={
          <>
            <Panel>
              <Shot
                natural
                src={`${A}/03-current-tab-menu.webp`}
                width={232}
                height={187}
                alt="Reason's thread menu with Pin, Rename, Copy session ID, Archive, and Computer, which has a submenu arrow."
              />
            </Panel>
            <Caption>The thread menu. Inside a thread, I could only reach it from the page tabs.</Caption>
            <div className="rs-note">
              <p>
                I only had the free plan, which has one teammate. With more teammates and computers, the problem grows, because the panel has no way to show which workspace a thread belongs to.
              </p>
            </div>
          </>
        }
      >
        <p>
          Pin, Rename, Copy session ID, Archive, and Computer live in a menu on the page tabs. In the panel, that menu only shows on the default screen. To use it, you go back to Chief of Staff first,
          then open the menu. That is an extra step every time.
        </p>
      </Block>

      {/* ── What I noticed ── */}
      <Block
        label="What I noticed"
        heading="A thread belongs to a teammate, and the panel should show that"
        media={
          <>
            <Panel>
              <div className="rs-tree-compare">
                <div>
                  <p className="rs-mini-label">Today</p>
                  <div className="rs-card">
                    <p className="rs-row is-ink">Chief of Staff</p>
                    <p className="rs-row">New thread</p>
                  </div>
                  <p className="rs-swap" aria-hidden>
                    ↕ takes turns with
                  </p>
                  <div className="rs-card">
                    <p className="rs-row is-ink">A thread</p>
                    <p className="rs-row">Back to Chief of Staff</p>
                  </div>
                </div>
                <div>
                  <p className="rs-mini-label">Concept</p>
                  <div className="rs-card">
                    <p className="rs-row is-ink">Chief of Staff</p>
                    <div className="rs-kids">
                      <p className="rs-row is-on">Run a test</p>
                      <p className="rs-row">New thread</p>
                      <p className="rs-row is-faint">+ New thread</p>
                    </div>
                  </div>
                </div>
              </div>
            </Panel>
            <Caption>Today the teammate and a thread share one spot. In the concept, threads sit under their teammate.</Caption>
          </>
        }
      >
        <p>Today the teammate and its threads take turns on the same spot. They are one hierarchy, so I drew them as one.</p>
      </Block>

      {/* ── Principles ── */}
      <Block
        label="Design principles"
        heading="Three rules for every change"
        media={
          <Panel>
            <div className="rs-principles">
              {["Nothing moves unless you move it.", "One click to anywhere.", "Actions live where the work is."].map((p, i) => (
                <div key={p} className="rs-principle">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </Panel>
        }
      />

      {/* ── The solution ── */}
      <Block
        id="solution"
        label="The solution"
        heading="One tree, and only the highlight moves"
        media={
          <>
            <Panel flush className="rs-crop">
              <Shot
                src={`${A}/06-concept-full-screen.webp`}
                width={1146}
                height={715}
                alt="My concept, full screen. The Sessions tree in the Activity panel has Chief of Staff as the root, the thread test selected with a soft fill underneath it, and a New thread row at the end."
              />
            </Panel>
            <Caption>The concept. Chief of Staff is the root, with its threads underneath.</Caption>
          </>
        }
      >
        <p>
          <strong>One tree.</strong> Chief of Staff is the root and its threads sit underneath. The container never changes. Only a highlight moves, so you can see exactly where you are.
        </p>
        <p>
          <strong>Switch in place.</strong> Click any thread in the tree. No tabs, no back button.
        </p>
      </Block>

      <Block
        label="The solution"
        heading="The menu sits on the thread"
        media={
          <>
            <Panel>
              <Shot
                natural
                src={`${A}/05-concept-tree-menu.webp`}
                width={370}
                height={392}
                alt="Close up of the concept's Sessions tree. The thread test is hovered, and its three-dot menu is open in place with Pin, Rename, Copy session ID, Archive, and Computer."
              />
            </Panel>
            <Caption>The three-dot menu opens right on the row, with the options the product already has.</Caption>
          </>
        }
      >
        <p>
          <strong>Menu where you need it.</strong> Every thread has a three-dot menu with the same options the product already has: Pin, Rename, Copy session ID, Archive, Computer. Right-click works too.
        </p>
        <p>
          <strong>Everything else stays.</strong> I kept Computer, Routines (with its collapse caret), and the pages card as they were. I only changed the parts that caused friction.
        </p>
      </Block>

      <Block label="The solution" heading="A soft fill that slides between rows">
        <p>
          <strong>Selection style.</strong> My first version used an orange edge on the selected row. It wrapped around the corners and looked off, so I switched to a soft fill that slides between rows.
        </p>
        <p>
          <strong>Motion.</strong> A new thread opens in the tree while its tab slides in. Archive collapses the row and offers Undo instead of a confirm dialog. Pinning slides the row to the top.
          Motion is off for people who prefer reduced motion.
        </p>
      </Block>

      <Block
        id="prototype"
        label="Live prototype"
        heading="Try both versions"
        media={
          <>
            <Prototype />
            <div className="rs-proto-m">
              <p>The prototype is a full desktop screen, so it needs a laptop or wider to use. Here it is full screen if you want a look anyway.</p>
              <a href={PROTOTYPE} target="_blank" rel="noopener">
                Open the prototype <span aria-hidden>↗</span>
              </a>
            </div>
            <p className="ck-caption rs-proto-cap">
              Best on a laptop or wider.{" "}
              <a href={PROTOTYPE} target="_blank" rel="noopener" className="rs-link">
                Open full screen
              </a>
            </p>
          </>
        }
      >
        <p>Try it below. Open a thread in Current and look for the way back. Then do the same in Concept.</p>
      </Block>

      {/* ── Before and after ── */}
      <Block
        id="before-after"
        label="Before and after"
        heading="Steps, counted in the panel"
        media={
          <table className="rs-table">
            <thead>
              <tr>
                <th scope="col">Task</th>
                <th scope="col">Current</th>
                <th scope="col">Concept</th>
              </tr>
            </thead>
            <tbody>
              {(
                [
                  ["Rename a thread while inside it", "Back to Chief of Staff, three-dot, Rename", "3 steps", "Three-dot, Rename", "2 steps"],
                  ["Go from one thread to another", "Back to Chief of Staff, then pick the thread", "2 steps", "Click the thread", "1 step"],
                  ["Find your way home", "A row that moves", null, "The root row never moves", null],
                ] as [string, string, string | null, string, string | null][]
              ).map(([task, now, nowN, next, nextN]) => (
                <tr key={task}>
                  <th scope="row">{task}</th>
                  <Cell label="Current" text={now} count={nowN} />
                  <Cell label="Concept" text={next} count={nextN} />
                </tr>
              ))}
            </tbody>
          </table>
        }
      />

      {/* ── Decisions ── */}
      <Block id="decisions" label="Decisions and tradeoffs" heading="What I merged, what I kept, and what I chose">
        <p>
          <strong>Merged the Chief of Staff card and the Threads list into one Sessions tree.</strong> Before, threads showed up twice: in a list, and again when they replaced the card.
        </p>
        <p>
          <strong>Kept the computer pinned at the top.</strong> Every session shares it, so it shouldn&apos;t move.
        </p>
        <p>
          <strong>Chose Undo over confirmation dialogs for Archive,</strong> so mistakes are cheap.
        </p>
      </Block>

      {/* ── Next ── */}
      <Block label="What I would test next" heading="Nothing here has been tested with users yet">
        <p>Time to return to the main chat, with five Reason users, in Current vs Concept.</p>
        <p>A workspace with several teammates and computers. The tree should hold each teammate with its threads.</p>
        <p>Narrow widths and keyboard use. Arrow keys already move through the tree.</p>
      </Block>

      {/* ── What I learned ── */}
      <Block id="learned" label="What I learned" heading="A layout bug can hide a hierarchy question">
        <p>A sibling-versus-child question can hide inside a layout bug. Fixing the hierarchy fixed the friction.</p>
        <p>Small interface changes need a working prototype to judge. The sliding highlight only made sense once I could use it.</p>
      </Block>

      <p className="rs-fine">Unofficial concept based on screenshots of Reason&apos;s free plan. Not affiliated with Reason.</p>

      <div style={{ marginTop: 96 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{CSS}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      {/* No site nav here: one way home, pinned above the section panel. */}
      <Link href="/" className="rs-home" aria-label="Back to home">
        <span aria-hidden>←</span>
        Home
      </Link>
      <CaseStudyNav sections={SECTIONS} accentColor={ACCENT} card />
      <main className="cs-body">{body}</main>
    </>
  );
}

function Cell({ label, text, count }: { label: string; text: string; count: string | null }): ReactNode {
  return (
    <td data-label={label}>
      {text}
      {count && <span className="rs-count">{count}</span>}
    </td>
  );
}

const CSS = `
  .rs-shot { display: block; width: 100%; height: auto; border-radius: 10px; box-shadow: 0 1px 2px rgba(23,23,23,0.06), 0 24px 40px -24px rgba(23,23,23,0.4); }
  .ck-panel.is-flush > .rs-shot { border-radius: 0; box-shadow: none; }
  .rs-tag { margin-bottom: 20px; padding: 3px 9px; border-radius: 6px; font-size: 12.5px; font-weight: 500; background: #EDEBE9; color: #635D58; }

  .rs-try {
    /* Centered in the screenshot's empty chat column. */
    position: absolute; left: 43.6%; top: 50%; transform: translate(-50%, -50%);
    display: inline-flex; align-items: center; height: 44px; padding: 0 20px; border-radius: 999px;
    background: #fff; color: #171717; font-size: 15px; font-weight: 500; text-decoration: none; white-space: nowrap;
    box-shadow: 0 1px 2px rgba(0,0,0,0.2), 0 12px 32px -12px rgba(0,0,0,0.6);
    transition: transform 160ms cubic-bezier(0.23,1,0.32,1);
  }
  .rs-try:active { transform: translate(-50%, -50%) scale(0.97); }
  .rs-try:focus-visible { outline: 2px solid ${ACCENT}; outline-offset: 3px; }

  .rs-proto-m { display: none; }
  .rs-frame { display: block; width: 100%; height: 620px; border: 0; border-radius: 12px; background: #0a0a0a; overflow: hidden; }
  .rs-map { display: grid; gap: 24px; width: 100%; }
  .rs-map-shot { position: relative; border-radius: 8px; overflow: hidden; background: #111; box-shadow: 0 1px 2px rgba(23,23,23,0.08), 0 18px 40px -22px rgba(23,23,23,0.35); }
  .rs-map-shot img { display: block; width: 100%; height: auto; }
  .rs-zone { position: absolute; top: 0; bottom: 0; pointer-events: none; }
  .rs-zone b { position: absolute; top: 10px; left: 10px; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #171717; font-size: 12px; font-weight: 600; box-shadow: 0 2px 6px rgba(0,0,0,0.35); }
  .rs-zone.is-side { left: 0; width: 15.6%; background: rgba(0,0,0,0.38); }
  .rs-zone.is-chat { left: 15.6%; width: 54.6%; background: rgba(0,0,0,0.38); }
  .rs-zone.is-panel { left: 70.2%; right: 0; border: 2px solid ${ACCENT}; border-radius: 0 8px 8px 0; }
  .rs-zone.is-panel b { background: ${ACCENT}; color: #fff; }
  .rs-map-key { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 0; padding: 0; list-style: none; }
  .rs-map-key li { display: flex; gap: 10px; }
  .rs-map-key b { flex: none; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #171717; font-size: 12px; font-weight: 600; box-shadow: 0 1px 2px rgba(23,23,23,0.12); }
  .rs-map-key li.is-me b { background: ${ACCENT}; color: #fff; }
  .rs-map-key strong { display: block; font-size: 15px; font-weight: 500; color: #171717; }
  .rs-map-key span { display: block; margin-top: 2px; font-size: 14px; line-height: 1.5; color: #6B6560; }
  @media (max-width: 760px) {
    .rs-map-key { grid-template-columns: minmax(0, 1fr); gap: 14px; }
    .rs-zone b { top: 6px; left: 6px; width: 18px; height: 18px; font-size: 10.5px; }
  }
  .rs-link { color: #171717; text-decoration: underline; text-underline-offset: 3px; text-decoration-color: rgba(23,23,23,0.3); }
  .rs-link:hover { text-decoration-color: #171717; }

  .rs-note { margin: 48px auto 0; max-width: 620px; padding: 20px 24px; border-radius: 12px; background: #FBF4EC; }
  .rs-note p { margin: 0; font-size: 16px; line-height: 1.6; color: #635D58; }

  .rs-tree-compare { display: grid; grid-template-columns: repeat(2, minmax(0, 260px)); gap: 48px; justify-content: center; width: 100%; }
  .rs-mini-label { margin: 0 0 10px; font-size: 13px; color: #928C88; }
  .rs-card { padding: 8px; border-radius: 14px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
  .rs-row { margin: 0; padding: 7px 10px; border-radius: 8px; font-size: 14px; color: #635D58; }
  .rs-row.is-ink { color: #171717; font-weight: 500; }
  .rs-row.is-on { background: #F3F1EF; color: #171717; }
  .rs-row.is-faint { color: #B5B0AB; }
  .rs-kids { margin-left: 14px; padding-left: 8px; border-left: 1px solid rgba(23,23,23,0.1); }
  .rs-swap { margin: 10px 0; text-align: center; font-size: 13px; color: #928C88; }

  .rs-principles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; width: min(760px, 100%); }
  .rs-principle { display: grid; gap: 18px; align-content: space-between; min-height: 132px; padding: 18px 20px; border-radius: 14px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
  .rs-principle span { font-size: 12px; color: ${ACCENT}; font-variant-numeric: tabular-nums; }
  .rs-principle p { margin: 0; font-size: 16px; line-height: 1.4; color: #171717; }

  .rs-table { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.5; }
  .rs-table th, .rs-table td { padding: 16px 16px 16px 0; text-align: left; vertical-align: top; border-top: 1px solid rgba(23,23,23,0.08); }
  .rs-table thead th { padding-top: 0; border-top: 0; font-weight: 400; color: #928C88; }
  .rs-table tbody th { width: 34%; font-weight: 500; color: #171717; }
  .rs-table td { color: #635D58; }
  .rs-count { display: block; margin-top: 2px; font-size: 13px; color: #928C88; font-variant-numeric: tabular-nums; }

  .rs-fine { margin-top: 128px; font-size: 13px; line-height: 1.5; color: #928C88; }

  /* The side nav shows from 1440px, fixed from 24px to 240px. Until the
     window is wide enough to center the column clear of it, the column
     starts just past the nav instead. */
  @media (min-width: 1440px) {
    .ck.ck > * { margin-left: max(232px, calc((100% - 960px) / 2)); }
  }

  /* Back home: pinned top left, sitting just above the section panel
     (which is fixed at left 24px, top 96px from 1440px up). */
  .rs-home {
    position: fixed; left: 24px; top: 40px; z-index: 41;
    display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px 0 12px;
    border-radius: 12px; background: #fff; color: #13181B; font-size: 13px; font-weight: 500; text-decoration: none;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08), 0 8px 20px -13px rgba(0,0,0,0.22);
    transition: transform 160ms cubic-bezier(0.23,1,0.32,1);
  }
  .rs-home span { color: #928C88; transition: transform 160ms cubic-bezier(0.23,1,0.32,1); }
  @media (hover: hover) { .rs-home:hover span { transform: translateX(-2px); } }
  .rs-home:active { transform: scale(0.97); }
  .rs-home:focus-visible { outline: 2px solid ${ACCENT}; outline-offset: 3px; }

  @media (max-width: 760px) {
    .rs-home { left: 16px; top: 16px; height: 36px; }
    .ck.ck { padding-top: 84px; }
    .rs-try { height: 38px; padding: 0 16px; font-size: 14px; }
    /* Phones: the full screen is too small to read, so show just the panel. */
    .rs-crop .rs-shot { aspect-ratio: 338 / 715; object-fit: cover; object-position: right top; }
    .rs-crop { max-width: 340px; margin-inline: auto; }
    .rs-frame, .rs-proto-cap { display: none; }
    .rs-proto-m { display: grid; justify-items: start; gap: 20px; padding: 24px; border-radius: 12px; background: #F8F8F8; }
    .rs-proto-m p { margin: 0; font-size: 15px; line-height: 1.55; color: #4A4541; }
    .rs-proto-m a { display: inline-flex; align-items: center; gap: 8px; padding: 12px 18px; border-radius: 999px; background: #171717; color: #fff; font-size: 15px; font-weight: 500; text-decoration: none; transition: transform 160ms cubic-bezier(0.23,1,0.32,1); }
    .rs-proto-m a:active { transform: scale(0.97); }
    .rs-tree-compare { grid-template-columns: minmax(0, 1fr); gap: 32px; }
    .rs-principles { grid-template-columns: minmax(0, 1fr); }
    .rs-principle { min-height: 0; }
    .rs-table thead { display: none; }
    .rs-table tr { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 0 16px; padding: 16px 0; border-top: 1px solid rgba(23,23,23,0.08); }
    .rs-table tbody th { grid-column: 1 / -1; width: auto; padding: 0 0 8px; border: 0; }
    .rs-table td { padding: 0; border: 0; }
    .rs-table td::before { content: attr(data-label); display: block; font-size: 13px; color: #928C88; }
    .rs-fine { margin-top: 88px; }
  }
`;
