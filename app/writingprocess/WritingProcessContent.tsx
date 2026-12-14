"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, Panel, PanelRow } from "@/components/case/kit";
import { Cards, Numbered, Quote } from "@/components/case/extras";

/* Writing Process: GCU's writing resource, from one overwhelming page to
 * eight guided ones. On the shared case study kit. */

export const WP_SECTIONS = [
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "first-iteration", label: "First iteration" },
  { id: "the-pivot", label: "The pivot" },
  { id: "final-solution", label: "Final design" },
  { id: "outcome", label: "Outcome" },
];

export const ACCENT = "#6B3FA0";

const F = "https://framerusercontent.com/images/";
const PROBLEM_IMAGES = [
  { src: `${F}XR1s5yIqoAkXajuYwVFwZQznPk.png`, alt: "The original writing resource, overview" },
  { src: `${F}xGvmGXt1GzRR0ReKqX8RuBD0I7g.png`, alt: "The original writing resource, detail" },
];
const ITERATION_IMAGES = [
  { src: `${F}PuNIHBQJnsQpEZhZTb3SMwQZGgQ.png`, alt: "First iteration, landing page" },
  { src: `${F}N8U4RzIbpHoY0LeQahcfhVUtqE.png`, alt: "First iteration, modal" },
  { src: `${F}nDyMUY2ydouKK9zTUudd9pLzM.png`, alt: "First iteration, resource layout" },
];
const STAGES = ["Prewriting", "Research", "Thesis", "Outlining", "Drafting", "Revising", "Editing", "Submission"];

/** One long page against eight focused ones. */
function Structure() {
  return (
    <div className="wp-struct">
      <div className="wp-before">
        <p className="wp-k">Before · one page</p>
        <div className="wp-long">
          {STAGES.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
      <span className="wp-to" aria-hidden>→</span>
      <div className="wp-after">
        <p className="wp-k">After · eight pages</p>
        <div className="wp-pages">
          {STAGES.map((s, i) => (
            <span key={s}>
              <b>{i + 1}</b>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The eight stage pages. Pick one; the full page scrolls inside the frame. */
function Stages() {
  const [i, setI] = useState(0);
  return (
    <div className="wp-stages">
      <div className="wp-tabs" role="tablist" aria-label="Writing stages">
        {STAGES.map((s, j) => (
          <button key={s} type="button" role="tab" aria-selected={j === i} className={j === i ? "is-on" : ""} onClick={() => setI(j)}>
            {s}
          </button>
        ))}
      </div>
      <div className="wp-frame" role="tabpanel" tabIndex={0} aria-label={`${STAGES[i]} page, scrollable`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={i} src={`/cases/wp/${STAGES[i].toLowerCase()}.webp`} alt={`The ${STAGES[i]} page`} />
      </div>
    </div>
  );
}

function Img({ src, alt }: { src: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" decoding="async" />;
}

export default function WritingProcessContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={ACCENT}>
      <CaseHeader
        year="2025 · Grand Canyon Education"
        title="Writing Process"
        summary="GCU's guide to writing a paper lived on one long, content-heavy page. I redesigned it as eight guided pages, one for each stage of the process."
        lede="The material was strong. The structure around it worked against the students it was meant to help."
        facts={[
          { label: "Role", lines: ["Product design intern"] },
          { label: "Team", lines: ["Me, a PM and a developer", "Mentored by three senior designers"] },
          { label: "Timeline", lines: ["8 weeks"] },
          { label: "Tools", lines: ["Figma, Illustrator"] },
        ]}
      >
        <Panel flush>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cases/wp-hero.webp" alt="The Drafting the Paper page from the redesigned writing resource." width={1784} height={1120} />
        </Panel>
      </CaseHeader>

      <Block
        id="problem"
        label="Problem"
        heading="The whole writing process, packed into one page"
        media={
          <>
            <PanelRow>
              {PROBLEM_IMAGES.map((im) => (
                <Panel key={im.src} flush>
                  <Img src={im.src} alt={im.alt} />
                </Panel>
              ))}
            </PanelRow>
            <Caption>The original resource. Every stage lived behind menus and tabs on one page.</Caption>
            <div style={{ marginTop: 36 }}>
              <Panel style={{ minHeight: 0 }}>
                <Cards
                  items={[
                    { k: "01", title: "No sense of progress", body: "Students couldn't tell where they were or what came next." },
                    { k: "02", title: "Media buried in menus", body: "Videos and handouts sat in modals, away from the instruction they supported." },
                    { k: "03", title: "Students did the assembly", body: "It expected self-navigation at the exact moment students needed a clear sequence." },
                  ]}
                />
              </Panel>
            </div>
          </>
        }
      >
        <p>To reach any one stage, like prewriting, drafting or revision, students had to dig through menus and tabs. Everything was there, but finding it took work.</p>
      </Block>

      <Block id="research" label="Research" heading="The structure was the problem">
        <p>Before opening Figma, I looked at other writing platforms built for students. The ones that worked best gave students what they needed for the stage they were in, and held the rest back.</p>
        <p>I also talked with students between classes about how they used writing resources and whether they went to Google or YouTube instead. Most said the official tools felt overwhelming, so they skimmed and gave up, or skipped them.</p>
        <Quote by="GCU student, informal research session">Navigating the old resource, it was easy to get lost. It felt like information was hidden in menus even when it was all related.</Quote>
      </Block>

      <Block
        id="first-iteration"
        label="First iteration"
        heading="Better organization alone wasn't enough"
        media={
          <>
            <PanelRow split={[1, 1, 1]}>
              {ITERATION_IMAGES.map((im) => (
                <Panel key={im.src} flush>
                  <Img src={im.src} alt={im.alt} />
                </Panel>
              ))}
            </PanelRow>
            <Caption>A landing page, with videos, handouts and transcripts in modals.</Caption>
          </>
        }
      >
        <p>My first pass kept the one-page model and cleaned it up: a central landing page with modals for videos, handouts and transcripts. I wanted to test whether clearer organization could fix it before proposing anything bigger.</p>
        <p>The visual changes landed well. But students still felt overwhelmed seeing the whole process at once, and opening a video in a modal made it harder to stay oriented. I&apos;d been treating it as a visual problem. Students were telling me it was structural.</p>
      </Block>

      <Block
        id="the-pivot"
        label="The pivot"
        heading="One stage, one page"
        media={
          <>
            <Panel style={{ minHeight: 0 }}>
              <Structure />
            </Panel>
            <Caption>The eight stages came out of the content itself.</Caption>
          </>
        }
      >
        <p>In a progress review, my manager suggested a fully linear model, with each stage of the writing process on its own page. I wireframed it, and at the next weekly design meeting, with my manager, two senior designers, a mid-level designer and the video team, the direction was approved.</p>
        <p>From there the work was mine: take the instruction, videos and downloads scattered across the old page and organize them into eight pages that made sense to students. I picked the stages by finding which subjects carried enough weight to stand alone.</p>
      </Block>

      <Block
        id="final-solution"
        label="Final design"
        heading="A clear path, one stage at a time"
        media={
          <>
            <Panel style={{ minHeight: 0, padding: 24 }}>
              <Stages />
            </Panel>
            <Caption>All eight pages. Pick a stage, then scroll the page inside the frame.</Caption>
            <Numbered
              items={[
                { title: "A plain-language summary", body: "What the stage is and why it matters, at the top of every page." },
                { title: "Video in context", body: "The instructional video sits right in the page, next to the instruction it supports." },
                { title: "Handouts for that step", body: "Downloads tied to the stage you're on." },
                { title: "Help, always in reach", body: "A resources section at the bottom of every page, plus links to the previous and next stage." },
              ]}
            />
          </>
        }
      >
        <p>Students no longer have to work out where they are or what comes next. Each page moves them forward.</p>
      </Block>

      <Block
        id="outcome"
        label="Outcome"
        heading="Approved, and headed to the writing department"
        media={
          <Panel style={{ minHeight: 0 }}>
            <Cards
              cols={2}
              items={[
                { k: "Discoverability", title: "Content where students need it", body: "Each page shows only what's relevant to that stage." },
                { k: "Focus", title: "One stage at a time", body: "Students can work on prewriting or revision without the whole process in view." },
                { k: "Media", title: "Videos and resources in context", body: "They're already on the page, at the right moment." },
                { k: "Standards", title: "Built to GCU's guidelines", body: "Typography, contrast and responsive layouts follow GCU's UI and accessibility standards." },
              ]}
            />
          </Panel>
        }
      >
        <p>The redesign is in final review before developer handoff and launch. In informal feedback sessions, students using the new flow found their starting point and next step without prompting, which the old page didn&apos;t support.</p>
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{`
        .wp-k { margin: 0 0 10px; font-size: 13px; color: var(--ck-label); }
        .wp-struct { display: grid; grid-template-columns: 180px auto minmax(0, 1fr); align-items: center; gap: 28px; width: 100%; max-width: 760px; }
        .wp-long { display: grid; gap: 3px; padding: 12px; border-radius: 10px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.05); }
        .wp-long span { font-size: 11.5px; line-height: 1.5; color: var(--ck-label); }
        .wp-to { font-size: 20px; color: var(--ck-label); }
        .wp-pages { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
        .wp-pages span { display: grid; gap: 4px; padding: 12px; border-radius: 10px; background: #fff; font-size: 13.5px; color: var(--ck-ink); box-shadow: 0 1px 2px rgba(23,23,23,0.05); }
        .wp-pages b { font-family: var(--font-geist-mono), monospace; font-size: 11px; font-weight: 400; color: var(--ck-accent); }

        .wp-stages { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 24px; width: 100%; }
        .wp-tabs { display: grid; align-content: start; gap: 2px; }
        .wp-tabs button { padding: 8px 10px; border: 0; border-radius: 6px; background: none; font: inherit; font-size: 14.5px; text-align: left; color: var(--ck-body); cursor: pointer; transition: background-color 0.15s ease, color 0.15s ease; }
        .wp-tabs button.is-on { background: var(--ck-accent); color: #fff; }
        @media (hover: hover) and (pointer: fine) { .wp-tabs button:not(.is-on):hover { background: rgba(23,23,23,0.05); color: var(--ck-ink); } }
        .wp-frame { height: 560px; overflow-y: auto; border-radius: 10px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.05), 0 18px 40px -22px rgba(23,23,23,0.25); overscroll-behavior: contain; }
        .wp-frame img { display: block; width: 100%; height: auto; }

        @media (max-width: 760px) {
          .wp-struct { grid-template-columns: minmax(0, 1fr); gap: 16px; }
          .wp-to { transform: rotate(90deg); justify-self: center; }
          .wp-pages { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .wp-stages { grid-template-columns: minmax(0, 1fr); gap: 12px; }
          .wp-tabs { display: flex; overflow-x: auto; gap: 4px; }
          .wp-tabs button { flex: none; }
          .wp-frame { height: 440px; }
        }
      `}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={WP_SECTIONS} accentColor={ACCENT} />
      <CaseStudyNav sections={WP_SECTIONS} accentColor={ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
