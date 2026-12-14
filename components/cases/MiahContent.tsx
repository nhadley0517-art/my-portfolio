"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, Panel } from "@/components/case/kit";
import { Cards, Closing, Credits, Numbered } from "@/components/case/extras";

/* Miah Families: a Canyon Creative project in two phases. The fall team made
 * the brand; I designed and built the website on the spring team. */

export const MIAH_SLUG = "miah-families";
export const MIAH_ACCENT = "#1BA6B8";
export const MIAH_SECTIONS = [
  { id: "brief", label: "Brief" },
  { id: "phases", label: "Two phases" },
  { id: "site", label: "The site" },
  { id: "client", label: "The client" },
  { id: "team", label: "Team" },
];

const CREDITS = [
  { name: "Mary Edwards", role: "Lead project manager" },
  { name: "Anna Zamora", role: "Web project manager and designer" },
  { name: "Noah Hadley", role: "Web designer", me: true },
  { name: "Lindsey Garfield", role: "Designer" },
  { name: "Kelley Bowen", role: "Designer" },
  { name: "Owen Ekstrom", role: "Copywriter" },
  { name: "Sydney Ruby", role: "Project manager and social media designer" },
];

/** Fall built the brand, spring built the site on it. My part is marked. */
function Phases() {
  const phases = [
    { when: "Fall 2025", what: "The brand", items: ["Logo", "Brand guide", "Visual identity"], mine: false },
    { when: "Spring 2026", what: "The website", items: ["Designed in Figma", "Built in Webflow", "Newsletter sign-ups", "Donations in the page"], mine: true },
  ];
  return (
    <div className="mf-phases">
      {phases.map((p, i) => (
        <div key={p.when} className={`mf-phase${p.mine ? " is-mine" : ""}`}>
          <p className="mf-when">
            {p.when}
            {p.mine && <span>My phase</span>}
          </p>
          <strong>{p.what}</strong>
          <ul>
            {p.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
          {i === 0 && <span className="mf-arrow" aria-hidden>→</span>}
        </div>
      ))}
    </div>
  );
}

/** Where a donation happens: before, a visitor left the site to give. */
function DonationFlow() {
  const rows = [
    { k: "Before", steps: ["Miah site", "Third-party page", "Checkout"], leave: true },
    { k: "After", steps: ["Miah site", "Checkout, in the page"], leave: false },
  ];
  return (
    <div className="mf-flow">
      {rows.map((r) => (
        <div key={r.k} className="mf-flow-row">
          <p className="mf-flow-k">{r.k}</p>
          <div className="mf-flow-steps">
            {r.steps.map((s, i) => (
              <span key={s} className="mf-flow-step-wrap">
                <span className={`mf-flow-step${r.leave && i === 1 ? " is-away" : ""}${!r.leave && i === 1 ? " is-good" : ""}`}>{s}</span>
                {i < r.steps.length - 1 && <span className="mf-flow-arrow" aria-hidden>→</span>}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function MiahContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={MIAH_ACCENT}>
      <CaseHeader
        year="Spring 2026 · Canyon Creative"
        title="Miah Families"
        summary="A new Oregon nonprofit for families navigating disability. It had a fresh brand and a basic Google Site. I designed and built the website it runs on."
        lede="I was the web designer on Canyon Creative's spring team. I designed the site in Figma, built it on my own in Webflow, and met with the client every week."
        facts={[
          { label: "Role", lines: ["Web designer", "Webflow developer"] },
          { label: "Team", lines: ["Seven at Canyon Creative"] },
          { label: "Timeline", lines: ["Spring 2026", "Brand in fall 2025"] },
          { label: "Built with", lines: ["Figma, Webflow", "Mailchimp, BetterWorld"] },
        ]}
      >
        <Panel flush>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cases/miah-hero.webp" alt="The Miah Families home page: Because different is better together, over a photo of a laughing child." width={1920} height={1241} />
        </Panel>
        <Caption>The home page as I designed and launched it.</Caption>
      </CaseHeader>

      <Block
        id="brief"
        label="Brief"
        heading="A brand-new nonprofit, starting from nothing"
        media={
          <Panel style={{ minHeight: 0 }}>
            <Cards
              items={[
                { k: "The client", title: "Community for families navigating disability", body: "With plans for recreational and residential spaces where everyone belongs." },
                { k: "The challenge", title: "Everything a nonprofit needs to grow", body: "A logo, brand guidelines, a website, newsletter sign-ups, and a way to take donations." },
                { k: "The answer", title: "A brand, then a site built on it", body: "Clear navigation, Mailchimp sign-ups, donations in the page, and video that lets families tell the story." },
              ]}
            />
          </Panel>
        }
      >
        <p>Miah Families builds community and support for families navigating disability. Its vision is recreational and residential spaces where no family has to walk alone.</p>
        <p>Before this project, its website was a basic Google Site that didn&apos;t reflect the mission, the new identity, or the community growing around it.</p>
      </Block>

      <Block
        id="phases"
        label="Two phases"
        heading="The fall team made the brand. I brought it to life."
        media={
          <>
            <Panel style={{ minHeight: 0 }}>
              <Phases />
            </Panel>
            <Caption>Canyon Creative took the project on across two semesters.</Caption>
          </>
        }
      >
        <p>The fall 2025 team created the logo, the brand guide and the visual identity. On the spring 2026 team, I refined that system and turned it into a complete website: page structure, layouts, responsive behavior, and patterns the client could reuse.</p>
      </Block>

      <Block
        id="site"
        label="Donations"
        heading="Giving happens without leaving the site"
        media={
          <>
            <Panel style={{ minHeight: 0 }}>
              <DonationFlow />
            </Panel>
            <Caption>BetterWorld&apos;s checkout, embedded in the page.</Caption>
          </>
        }
      >
        <p>I set up the BetterWorld donation campaigns and embedded checkout right in the page. A visitor who decides to give finishes on the Miah Families site instead of being sent to a third-party page.</p>
      </Block>

      <Block label="The build" heading="Everything else a young nonprofit needs">
        <Numbered
          items={[
            { title: "A full responsive site", body: "Designed in Figma and built on my own in Webflow, from the home page down." },
            { title: "Newsletter sign-ups", body: "An on-brand Mailchimp form, with my own edits to the embedded form code so it matched the site." },
            { title: "Reusable patterns", body: "Layouts and sections built to be reused across the site." },
            { title: "Video up front", body: "Featured video, so families can tell the story in their own words." },
          ]}
        />
      </Block>

      <Block id="client" label="The client" heading="Weekly check-ins, and pushback when it mattered">
        <p>I worked directly with the client every week, turning feedback into changes. When a request would have cost clarity or usability, I pushed back and explained why.</p>
      </Block>

      <Block id="team" label="Team" heading="Seven people across design, writing and project management">
        <Credits people={CREDITS} note="Team as credited by Canyon Creative." />
        <Closing
          href="https://www.miahfamilies.org/"
          label="Visit Miah Families"
          note="The site has grown since launch through the client's own updates. The original structure, architecture and Webflow build are mine."
        />
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{`
        .mf-phases { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; width: 100%; max-width: 720px; }
        .mf-phase { position: relative; padding: 24px; border-radius: 10px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
        .mf-phase.is-mine { outline: 2px solid var(--ck-accent); outline-offset: 3px; }
        .mf-when { display: flex; align-items: center; justify-content: space-between; margin: 0 0 12px; font-size: 13px; color: var(--ck-label); }
        .mf-when span { padding: 2px 8px; border-radius: 999px; background: var(--ck-accent); color: #fff; font-size: 12px; }
        .mf-phase strong { display: block; font-size: 18px; font-weight: 500; color: var(--ck-ink); }
        .mf-phase ul { margin: 14px 0 0; padding: 0; list-style: none; display: grid; gap: 8px; }
        .mf-phase li { position: relative; padding-left: 16px; font-size: 15px; color: var(--ck-body); }
        .mf-phase li::before { content: ""; position: absolute; left: 0; top: 9px; width: 6px; height: 6px; border-radius: 50%; background: var(--ck-accent); opacity: 0.6; }
        .mf-arrow { position: absolute; right: -30px; top: 50%; transform: translateY(-50%); font-size: 18px; color: var(--ck-label); }

        .mf-flow { display: grid; gap: 28px; width: 100%; max-width: 720px; }
        .mf-flow-k { margin: 0 0 10px; font-size: 13px; color: var(--ck-label); }
        .mf-flow-steps { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
        .mf-flow-step-wrap { display: inline-flex; align-items: center; gap: 10px; }
        .mf-flow-step { padding: 12px 16px; border-radius: 10px; background: #fff; font-size: 15px; color: var(--ck-ink); box-shadow: 0 1px 2px rgba(23,23,23,0.05); }
        .mf-flow-step.is-away { background: transparent; box-shadow: inset 0 0 0 1px rgba(23,23,23,0.18); color: var(--ck-label); border-style: dashed; }
        .mf-flow-step.is-good { background: var(--ck-accent); color: #fff; }
        .mf-flow-arrow { color: var(--ck-label); }

        @media (max-width: 760px) {
          .mf-phases { grid-template-columns: minmax(0, 1fr); gap: 32px; }
          .mf-arrow { right: auto; left: 50%; top: auto; bottom: -26px; transform: translateX(-50%) rotate(90deg); }
        }
      `}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={MIAH_SECTIONS} accentColor={MIAH_ACCENT} />
      <CaseStudyNav sections={MIAH_SECTIONS} accentColor={MIAH_ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
