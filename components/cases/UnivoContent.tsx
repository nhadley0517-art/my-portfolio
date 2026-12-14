"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, LoopVideo, Panel, PanelRow } from "@/components/case/kit";
import { Numbered } from "@/components/case/extras";

/* Univo: a student concept that puts a plain-language summary on top of
 * medical records, leaving the clinician's words untouched underneath. */

export const UNIVO_SLUG = "univo";
export const UNIVO_ACCENT = "#3D7BFF";
export const UNIVO_SECTIONS = [
  { id: "problem", label: "Problem" },
  { id: "approach", label: "Approach" },
  { id: "screens", label: "Screens" },
  { id: "process", label: "Process" },
  { id: "scope", label: "Scope" },
];

const F = "https://framerusercontent.com/images/";
const SCREENS = [
  { src: `${F}ghJ6svUJ6gHdAOLPeICeZgRVivI.png`, alt: "Overview", cap: "Overview" },
  { src: `${F}3knfP3ccjan5Bk5xgQT4u8o.png`, alt: "Visit summary", cap: "Visit summary" },
  { src: `${F}Qf1ga3gPk9n8s9KWXh5Se1KSLQ.png`, alt: "Diagnoses", cap: "Diagnoses" },
  { src: `${F}4ykcvFM32fAHDjNT2ww9jzeIY.png`, alt: "Medications", cap: "Medications" },
  { src: `${F}QlAYHhmDDPAKHzk8I66wfrX8.png`, alt: "Next steps", cap: "Next steps" },
  { src: `${F}X2Z6xbl9ATopFmJGk8GLsjhqKc.png`, alt: "Insurance details", cap: "Insurance" },
];

/** The idea in one picture: a summary layer above the original note. */
function Layers() {
  return (
    <div className="uv-layers">
      <div className="uv-layer is-top">
        <p className="uv-k">What the patient reads first</p>
        <strong>Plain-language summary</strong>
        <ul>
          <li>Diagnoses</li>
          <li>Medications</li>
          <li>Next steps</li>
          <li>Recent visits</li>
          <li>Insurance</li>
        </ul>
      </div>
      <div className="uv-layer is-base">
        <strong>The clinician&apos;s note, kept as written</strong>
        <span className="uv-lines" aria-hidden>
          <i /><i /><i /><i />
        </span>
      </div>
    </div>
  );
}

export default function UnivoContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={UNIVO_ACCENT}>
      <CaseHeader
        year="Student project"
        title="Univo"
        summary="A mobile app concept that turns complex medical records into plain-language summaries patients can follow."
        lede="It puts diagnoses, medications, next steps, recent visits and insurance in one place, written for the patient."
        facts={[
          { label: "Role", lines: ["UX and UI designer"] },
          { label: "Team", lines: ["Solo"] },
          { label: "Timeline", lines: ["4 weeks"] },
          { label: "Built with", lines: ["Figma, Illustrator"] },
        ]}
      >
        <Panel flush>
          <LoopVideo src="/univo-hero.webm" label="Univo, scrolling through a visit summary" eager />
        </Panel>
      </CaseHeader>

      <Block id="problem" label="Problem" heading="Patients could open their records. Reading them was the hard part.">
        <p>Medical notes are written for clinicians. They&apos;re dense, full of jargon, and structured for documentation instead of decisions. I reviewed anonymized visit summaries and existing patient portals, and the gap kept showing up in the same place: comprehension.</p>
      </Block>

      <Block
        id="approach"
        label="Approach"
        heading="A summary on top, the original underneath"
        media={
          <>
            <Panel style={{ minHeight: 0 }}>
              <Layers />
            </Panel>
            <Caption>The summary layer sits above the note. The note itself never changes.</Caption>
          </>
        }
      >
        <p>Rewriting clinical language would be a real liability and a trust risk. So I left the clinician&apos;s words alone and added a summary-first layer above them. Patients get clarity, and the record stays accurate.</p>
      </Block>

      <Block
        id="screens"
        label="Screens"
        heading="Everything a patient asks after a visit, up front"
        media={
          <div className="uv-shots">
            <PanelRow>
              {SCREENS.slice(0, 2).map((s) => (
                <Panel key={s.src} flush>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={`Univo: ${s.alt}`} loading="lazy" decoding="async" />
                </Panel>
              ))}
            </PanelRow>
            <div style={{ height: 8 }} />
            <PanelRow>
              {SCREENS.slice(2, 4).map((s) => (
                <Panel key={s.src} flush>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={`Univo: ${s.alt}`} loading="lazy" decoding="async" />
                </Panel>
              ))}
            </PanelRow>
            <div style={{ height: 8 }} />
            <PanelRow>
              {SCREENS.slice(4, 6).map((s) => (
                <Panel key={s.src} flush>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={`Univo: ${s.alt}`} loading="lazy" decoding="async" />
                </Panel>
              ))}
            </PanelRow>
            <Caption>Overview, visit summary, diagnoses, medications, next steps and insurance.</Caption>
          </div>
        }
      >
        <p>The information architecture leads with what a patient wants to know after a visit, and keeps the details one tap away.</p>
      </Block>

      <Block id="process" label="Process" heading="From records to a prototype in four weeks">
        <Numbered
          items={[
            { title: "Reviewed real records", body: "Anonymized visit summaries and existing patient portals showed that comprehension was the gap." },
            { title: "Designed summary-first", body: "An information architecture that surfaces diagnoses, medications, next steps, visits and insurance up front." },
            { title: "Tightened from feedback", body: "Early wireframes went in front of people, and I adjusted contrast, spacing and label clarity based on what they said." },
            { title: "Built the prototype", body: "A full high-fidelity prototype in Figma, balancing plain language with clinical accuracy." },
          ]}
        />
      </Block>

      <Block id="scope" label="Scope" heading="Start small, earn trust first">
        <p>If Univo went to market, I&apos;d launch it as a limited pilot: read-only visit summaries inside a single provider network. That proves the comprehension gains before taking on full integration with hospital record systems.</p>
        <p>Healthcare design at this level is a trust and compliance problem as much as a usability one. Scoping around privacy law, the liability of altering a clinician&apos;s words, and integration complexity mattered as much as the interface.</p>
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
      </div>

      <style>{`
        /* The screens sit on white canvases; multiply lets the panel gray show through. */
        .uv-shots .ck-panel.is-flush > img { aspect-ratio: 2880 / 1960; object-fit: cover; mix-blend-mode: multiply; }
        .uv-layers { position: relative; width: 100%; max-width: 560px; padding-bottom: 108px; }
        .uv-layer { padding: 24px; border-radius: 12px; }
        .uv-layer strong { display: block; font-size: 18px; font-weight: 500; color: var(--ck-ink); }
        .uv-k { margin: 0 0 8px; font-size: 13px; color: var(--ck-label); }
        .uv-layer.is-top { position: relative; z-index: 2; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.05), 0 24px 48px -24px rgba(23,23,23,0.3); }
        .uv-layer.is-top .uv-k { color: var(--ck-accent); }
        .uv-layer.is-top ul { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0 0; padding: 0; list-style: none; }
        .uv-layer.is-top li { padding: 4px 10px; border-radius: 999px; background: color-mix(in srgb, var(--ck-accent) 10%, white); color: var(--ck-ink); font-size: 13.5px; }
        .uv-layer.is-base { position: absolute; left: 32px; right: -32px; bottom: 0; z-index: 1; height: 190px; display: flex; flex-direction: column; justify-content: flex-end; background: #ECECEC; }
        .uv-lines { display: grid; gap: 6px; margin-top: 10px; }
        .uv-lines i { display: block; height: 6px; border-radius: 3px; background: rgba(23,23,23,0.12); }
        .uv-lines i:nth-child(2) { width: 82%; }
        .uv-lines i:nth-child(4) { width: 64%; }
        @media (max-width: 760px) { .uv-layer.is-base { right: 0; left: 16px; } }
      `}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={UNIVO_SECTIONS} accentColor={UNIVO_ACCENT} />
      <CaseStudyNav sections={UNIVO_SECTIONS} accentColor={UNIVO_ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
