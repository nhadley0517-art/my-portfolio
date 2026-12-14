"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, Panel } from "@/components/case/kit";
import { Cards, Closing, Numbered } from "@/components/case/extras";

/* Actively AI: a one-week launch sprint at Canyon Creative, alongside the
 * founder and an outside agency. My part was the solution pages by role. */

export const ACTIVELY_SLUG = "actively-ai";
export const ACTIVELY_ACCENT = "#FF6A3D";
export const ACTIVELY_SECTIONS = [
  { id: "sprint", label: "The sprint" },
  { id: "roles", label: "Four roles" },
  { id: "process", label: "How we worked" },
  { id: "contributed", label: "What I did" },
];

/** Who was in the file: everyone worked in one place, around one deadline. */
function Room() {
  const people = [
    { who: "Actively's founder", does: "Feedback every day" },
    { who: "Project manager", does: "From Canyon Creative" },
    { who: "Outside design agency", does: "A larger team of designers" },
    { who: "Me", does: "Solution pages and homepage directions", me: true },
  ];
  return (
    <div className="ac-room">
      <div className="ac-hub">One shared Figma file</div>
      <div className="ac-people">
        {people.map((p) => (
          <div key={p.who} className={`ac-person${p.me ? " is-me" : ""}`}>
            <strong>{p.who}</strong>
            <span>{p.does}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ActivelyContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={ACTIVELY_ACCENT}>
      <CaseHeader
        year="Launch sprint · Canyon Creative"
        title="Actively AI"
        summary="Actively AI makes a platform that helps revenue teams work every account more intelligently. It was getting ready to launch a new marketing site."
        lede="I joined a one-week sprint to help finish it. I designed the solution pages for each of the roles the product serves, and explored early homepage directions."
        facts={[
          { label: "Role", lines: ["Product design support"] },
          { label: "Team", lines: ["Actively AI's founder", "Canyon Creative", "An outside design agency"] },
          { label: "Timeline", lines: ["One week"] },
          { label: "Status", lines: ["Site launched after the sprint"] },
        ]}
      >
        <Panel flush>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cases/actively-hero.webp" alt="Actively AI's site: Revenue at infinite scale, with a product card and customer logos." width={1920} height={1241} />
        </Panel>
        <Caption>The launched site.</Caption>
      </CaseHeader>

      <Block id="sprint" label="The sprint" heading="One week to help finish a launch">
        <p>During my internship at Canyon Creative, I joined a cross-agency sprint to get key parts of the new site across the finish line. I worked with Actively&apos;s founder, a Canyon Creative project manager, and a larger outside design team, all in one shared Figma file.</p>
      </Block>

      <Block
        id="roles"
        label="Four roles"
        heading="One product, explained four different ways"
        media={
          <>
            <Panel style={{ minHeight: 0 }}>
              <Cards
                cols={4}
                items={[
                  { k: "Solution page", title: "Chief Revenue Officers" },
                  { k: "Solution page", title: "Account Executives" },
                  { k: "Solution page", title: "SDRs" },
                  { k: "Solution page", title: "Internal AI Teams" },
                ]}
              />
            </Panel>
            <Caption>The four solution pages I designed.</Caption>
          </>
        }
      >
        <p>Each role uses the product differently, so each one got its own page. My job was turning complex AI and go-to-market ideas into a clear story for that one reader.</p>
        <p>I designed the layouts and interface for all four, plus reusable components and supporting visuals the pages share.</p>
      </Block>

      <Block
        id="process"
        label="How we worked"
        heading="Daily reviews, in one shared file"
        media={
          <>
            <Panel style={{ minHeight: 0 }}>
              <Room />
            </Panel>
            <Caption>Everyone worked in the same file, with feedback every day.</Caption>
          </>
        }
      >
        <p>Feedback came every day, so work moved fast. I iterated alongside several other designers in the same Figma file, and my homepage mockups went straight to the founder for review.</p>
      </Block>

      <Block id="contributed" label="What I did" heading="My part of a bigger launch">
        <Numbered
          items={[
            { title: "Solution pages for four roles", body: "Layout and interface explorations for CROs, Account Executives, SDRs and Internal AI Teams." },
            { title: "Reusable components", body: "Interface pieces and visual moments for the site's product storytelling." },
            { title: "Homepage directions", body: "Early mockups, reviewed directly with Actively's founder, that informed the launch work." },
            { title: "Daily iteration", body: "Feedback sessions every day, iterating quickly in the shared file." },
          ]}
        />
        <Closing
          href="https://www.actively.ai/"
          label="Visit Actively AI"
          note="This was a focused part of a larger launch. The live site has kept changing since release, and some of the role-based pages and pieces from my sprint are still part of it."
        />
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{`
        .ac-room { display: grid; justify-items: center; gap: 24px; width: 100%; }
        .ac-hub { padding: 12px 20px; border-radius: 999px; background: var(--ck-ink); color: #fff; font-size: 15px; }
        .ac-people { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; width: 100%; }
        .ac-person { display: grid; gap: 6px; padding: 18px; border-radius: 10px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
        .ac-person strong { font-size: 15px; font-weight: 500; color: var(--ck-ink); }
        .ac-person span { font-size: 14px; line-height: 1.45; color: var(--ck-body); }
        .ac-person.is-me { outline: 2px solid var(--ck-accent); outline-offset: 3px; }
        @media (max-width: 760px) { .ac-people { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      `}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={ACTIVELY_SECTIONS} accentColor={ACTIVELY_ACCENT} />
      <CaseStudyNav sections={ACTIVELY_SECTIONS} accentColor={ACTIVELY_ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
