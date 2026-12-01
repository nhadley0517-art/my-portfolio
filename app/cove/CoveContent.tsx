"use client";

import React from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MorphHero from "@/components/MorphHero";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, LoopVideo, Panel } from "@/components/case/kit";
import { useLoop } from "@/components/case/useLoop";

export const COVE_SECTIONS = [
  { id: "problem", label: "Problem" },
  { id: "design-system", label: "Design system" },
  { id: "product", label: "Product" },
  { id: "intelligence", label: "Intelligence" },
  { id: "reflection", label: "Reflection" },
];

export const ACCENT = "#4F46E5"; // brand / primary-600
const MONO = "var(--font-geist-mono), ui-monospace, monospace";
const SANS = "var(--font-geist-sans), ui-sans-serif, sans-serif";
const LABEL = "#928C88";
const FAINT = "#B5B0AB";
const HAIR = "#EEEBE8";

/* ── The problem, as four cards that build in ── */

const PROBLEMS = [
  "Jobs live in text threads",
  "Scheduling is manual and error-prone",
  "No visibility into revenue or patterns",
  "Client history is scattered or nonexistent",
];

function ProblemCards() {
  const ref = useLoop<HTMLDivElement>(7);
  return (
    <div ref={ref} className="cv-problems">
      {PROBLEMS.map((p, i) => (
        <div key={p} className="cv-problem" data-at={(0.05 + i * 0.08).toFixed(2)}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <p>{p}</p>
        </div>
      ))}
    </div>
  );
}

/* ── The design tokens ── */

const BRAND_RAMP = [
  { step: "50", hex: "#EEF2FF" }, { step: "100", hex: "#E0E7FF" }, { step: "200", hex: "#C7D2FE" }, { step: "300", hex: "#A5B4FC" },
  { step: "400", hex: "#818CF8" }, { step: "500", hex: "#6366F1" }, { step: "600", hex: "#4F46E5" }, { step: "700", hex: "#4338CA" },
  { step: "800", hex: "#3730A3" }, { step: "900", hex: "#312E81" }, { step: "950", hex: "#1E1B4B" },
];
const NEUTRAL_RAMP = [
  { step: "50", hex: "#FAFAFA" }, { step: "100", hex: "#F4F4F5" }, { step: "200", hex: "#E4E4E7" }, { step: "300", hex: "#D4D4D8" },
  { step: "400", hex: "#A1A1AA" }, { step: "500", hex: "#71717A" }, { step: "600", hex: "#52525B" }, { step: "700", hex: "#3F3F46" },
  { step: "800", hex: "#27272A" }, { step: "900", hex: "#18181B" }, { step: "950", hex: "#09090B" },
];
const SEMANTIC = [
  { name: "Success", base: "#16A34A", light: "#DCFCE7" },
  { name: "Warning", base: "#F59E0B", light: "#FEF3C7" },
  { name: "Error", base: "#EF4444", light: "#FEE2E2" },
  { name: "Info", base: "#0EA5E9", light: "#E0F2FE" },
];
const TYPE_SCALE = [
  { label: "5xl", px: 48 }, { label: "3xl", px: 30 }, { label: "xl", px: 20 }, { label: "base", px: 16 }, { label: "xs", px: 12 },
];
const SPACING_SCALE = [
  { label: "1", px: 4 }, { label: "2", px: 8 }, { label: "4", px: 16 }, { label: "6", px: 24 }, { label: "12", px: 48 }, { label: "24", px: 96 },
];
const RADIUS_SCALE = [
  { label: "sm", px: 4 }, { label: "base", px: 8 }, { label: "lg", px: 10 }, { label: "xl", px: 12 }, { label: "2xl", px: 16 }, { label: "3xl", px: 24 },
];
const SHADOWS = [
  { label: "xs", css: "0 1px 2px rgba(16,12,40,0.06)" },
  { label: "md", css: "0 4px 8px -2px rgba(16,12,40,0.10), 0 2px 4px -2px rgba(16,12,40,0.06)" },
  { label: "xl", css: "0 20px 25px -5px rgba(16,12,40,0.14), 0 8px 10px -6px rgba(16,12,40,0.08)" },
];

function TokenGroup({ label, caption, first = false, children }: { label: string; caption?: string; first?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ paddingTop: first ? 0 : 28, marginTop: first ? 0 : 28, borderTop: first ? "none" : `1px solid ${HAIR}` }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
        <p style={{ fontSize: 13, color: LABEL }}>{label}</p>
        {caption && <p style={{ fontSize: 11, color: FAINT, fontFamily: MONO }}>{caption}</p>}
      </div>
      {children}
    </div>
  );
}

function Ramp({ swatches, highlight }: { swatches: { step: string; hex: string }[]; highlight?: string }) {
  return (
    <div className="cv-ramp">
      {swatches.map((s) => {
        const active = s.step === highlight;
        return (
          <div key={s.step} className="cv-swatch">
            <div style={{ height: 40, borderRadius: 8, background: s.hex, border: "1px solid rgba(0,0,0,0.06)", boxShadow: active ? `0 0 0 2px #fff, 0 0 0 4px ${s.hex}` : "none" }} />
            <p style={{ fontSize: 10, color: active ? "#171717" : LABEL, fontWeight: active ? 600 : 400, fontFamily: MONO, textAlign: "center", marginTop: 8 }}>{s.step}</p>
          </div>
        );
      })}
    </div>
  );
}

function TokenSheet() {
  return (
    <div className="cv-sheet">
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, marginBottom: 4 }}>
        <p style={{ fontSize: 15, fontWeight: 500, color: "#171717" }}>Cove design tokens</p>
        <p style={{ fontSize: 11, color: FAINT, fontFamily: MONO }}>tokens.css</p>
      </div>
      <p style={{ fontSize: 13, color: LABEL, marginBottom: 24 }}>Indigo brand · neutrals · Geist · 4px base</p>

      <TokenGroup label="Brand · indigo" caption="--color-primary-*" first>
        <Ramp swatches={BRAND_RAMP} highlight="600" />
        <p style={{ fontSize: 12, color: LABEL, marginTop: 12 }}>
          <span style={{ color: ACCENT, fontWeight: 600, fontFamily: MONO }}>600</span> is the brand default: logo, primary actions, focus ring.
        </p>
      </TokenGroup>
      <TokenGroup label="Neutral" caption="--color-neutral-*">
        <Ramp swatches={NEUTRAL_RAMP} />
      </TokenGroup>
      <TokenGroup label="Semantic" caption="success · warning · error · info">
        <div className="cv-semantic">
          {SEMANTIC.map((s) => (
            <div key={s.name}>
              <div style={{ display: "flex", borderRadius: 10, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)" }}>
                <div style={{ flex: 1, height: 36, background: s.light }} />
                <div style={{ flex: 1, height: 36, background: s.base }} />
              </div>
              <p style={{ fontSize: 12, fontWeight: 500, color: "#171717", marginTop: 8 }}>{s.name}</p>
              <p style={{ fontSize: 11, color: LABEL, fontFamily: MONO }}>{s.base}</p>
            </div>
          ))}
        </div>
      </TokenGroup>
      <TokenGroup label="Type scale" caption="Geist Sans">
        {TYPE_SCALE.map((t, i) => (
          <div key={t.label} style={{ display: "flex", alignItems: "baseline", gap: 20, paddingBottom: i < TYPE_SCALE.length - 1 ? 12 : 0, marginBottom: i < TYPE_SCALE.length - 1 ? 12 : 0, borderBottom: i < TYPE_SCALE.length - 1 ? `1px solid ${HAIR}` : "none" }}>
            <span style={{ fontSize: 11, color: LABEL, fontFamily: MONO, width: 44, flexShrink: 0 }}>{t.label}</span>
            <span style={{ fontFamily: SANS, fontSize: `${t.px}px`, fontWeight: 600, color: "#171717", lineHeight: 1.1, letterSpacing: "-0.02em", flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap" }}>Cove</span>
            <span style={{ fontSize: 11, color: FAINT, fontFamily: MONO, flexShrink: 0 }}>{t.px}px</span>
          </div>
        ))}
      </TokenGroup>
      <div className="cv-scales">
        <TokenGroup label="Spacing" caption="4px base">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {SPACING_SCALE.map((s) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 11, color: LABEL, fontFamily: MONO, width: 24, flexShrink: 0 }}>{s.label}</span>
                <div style={{ height: 12, width: s.px, background: ACCENT, borderRadius: 4, flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: FAINT, fontFamily: MONO }}>{s.px}px</span>
              </div>
            ))}
          </div>
        </TokenGroup>
        <TokenGroup label="Radius" caption="sm → 3xl">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {RADIUS_SCALE.map((r) => (
              <div key={r.label} style={{ textAlign: "center" }}>
                <div style={{ width: 48, height: 48, background: "#EEF2FF", border: `1.5px solid ${ACCENT}`, borderTopLeftRadius: r.px, borderTopRightRadius: r.px }} />
                <p style={{ fontSize: 11, color: LABEL, fontFamily: MONO, marginTop: 8 }}>{r.label}</p>
              </div>
            ))}
          </div>
        </TokenGroup>
        <TokenGroup label="Elevation" caption="--shadow-*">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
            {SHADOWS.map((sh) => (
              <div key={sh.label} style={{ textAlign: "center" }}>
                <div style={{ width: 64, height: 48, background: "#fff", border: `1px solid ${HAIR}`, borderRadius: 10, boxShadow: sh.css }} />
                <p style={{ fontSize: 11, color: LABEL, fontFamily: MONO, marginTop: 12 }}>{sh.label}</p>
              </div>
            ))}
          </div>
        </TokenGroup>
      </div>
    </div>
  );
}

/* ── The product, one feature per block ── */

type Feature = { id?: string; label: string; heading: string; body: string; video: string; caption: string };

const PRODUCT: Feature[] = [
  {
    label: "Dashboard",
    heading: "The numbers first, the chart second",
    body: "The dashboard leads with four year-to-date stat cards, so the most important numbers are visible immediately. The revenue chart sits below them because context matters more than the chart itself. Recent activity on the right keeps the owner aware of what's happening without navigating anywhere.",
    video: "/dashboard-demo.mp4",
    caption: "Year to date, then the trend, then what just happened.",
  },
  {
    label: "Creating a booking",
    heading: "A booking in four guided steps",
    body: "A slide-over panel walks through choosing the client, picking the service, setting the schedule, and confirming. Client details pull straight from the profile, so nothing gets entered twice. The schedule step shows flagged days, 30-minute slots, and employee assignment, and the new booking appears everywhere the moment it's confirmed.",
    video: "/creating-a-booking-demo.mp4",
    caption: "Client, service, schedule, confirm.",
  },
  {
    label: "Bookings and calendar",
    heading: "The calendar won because owners think in days",
    body: "We tested a list view first. Owners kept asking where their Tuesday was, so the calendar became the default. Job pills are color coded by status so the week can be scanned at a glance, and clicking a day opens a side panel instead of navigating away.",
    video: "/bookings-and-calendar-demo.mp4",
    caption: "The week, color coded by status.",
  },
  {
    label: "Job detail",
    heading: "Status at the top, where owners actually look",
    body: "An earlier version buried the status timeline below the job details, and owners missed it entirely. It moved to the top. Each state has a timestamp and a one-line description, and marking a job complete is the primary action because it's the most frequent one in the product.",
    video: "/Job-Detail-and-Status-Timeline-demo.mp4",
    caption: "The status timeline, moved to the top.",
  },
  {
    label: "Client profile",
    heading: "Repeat customers, surfaced before they drift",
    body: "Booking history comes first on a client profile, because service businesses live on repeat customers. A re-engagement signal surfaces clients who haven't booked in a while, so the owner doesn't have to go looking.",
    video: "/client-profile-demo.mp4",
    caption: "History first, then who's gone quiet.",
  },
  {
    label: "Payments",
    heading: "Paid job by job, so tracked week by week",
    body: "Service businesses get paid job by job and need to see patterns at that resolution, so the weekly view won over monthly. Overdue rows have a soft red tint so nothing slips through unnoticed.",
    video: "/payments-demo.mp4",
    caption: "The weekly view, with overdue rows tinted.",
  },
  {
    label: "Phone",
    heading: "One shared number, so no conversation is stuck on one phone",
    body: "The conversation view mirrors a familiar messaging pattern, because most of these owners talk to clients over text. The business number is shared across employees, so client conversations never get trapped on one person's phone.",
    video: "/phone-demo.mp4",
    caption: "Texting clients from the business number.",
  },
];

const AI: Feature[] = [
  {
    label: "Payment follow-ups",
    heading: "Overdue invoices, one tap from a reminder",
    body: "On the Payments page, the AI panel opens with a summary for that screen: this month against last, every overdue invoice with a one-tap reminder, and a projection of where the month lands if pending payments clear.",
    video: "/payment-followup-demo.mp4",
    caption: "A summary written for the page it's on.",
  },
  {
    label: "Post-job communication",
    heading: "The follow-up message, already written",
    body: "When a job is marked complete, a card slides in with a follow-up message ready to send. One tap sends it. We considered a menu of options on the phone page, but owners didn't want to choose. They wanted it done.",
    video: "/post-job-phone-demo.mp4",
    caption: "One tap, after every job.",
  },
  {
    label: "Dashboard insights",
    heading: "Three insights at most, so they get read",
    body: "The dashboard surfaces two or three insights the owner would otherwise have to go looking for. We capped it at three. With more than that, owners stopped reading them entirely.",
    video: "/dashboard-insights-demo.mp4",
    caption: "Never more than three.",
  },
];

function FeatureBlock({ f, id }: { f: Feature; id?: string }) {
  return (
    <Block
      id={id}
      label={f.label}
      heading={f.heading}
      media={
        <>
          <Panel flush>
            <LoopVideo src={f.video} label={f.label} />
          </Panel>
          <Caption>{f.caption}</Caption>
        </>
      }
    >
      <p>{f.body}</p>
    </Block>
  );
}

export default function CoveContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={ACCENT}>
      <CaseHeader
        year="2026 · In development"
        title="Cove"
        summary="A field service CRM for the businesses that keep everything running: cleaners, detailers, pest control, anyone who travels to their clients."
        lede="A friend kept seeing service businesses run on text threads and spreadsheets, and wanted to build the CRM they actually needed. I came on as the founding designer and built the product from zero, from the design system to a working prototype."
        facts={[
          { label: "Role", lines: ["Founding product designer"] },
          { label: "Timeline", lines: ["May 2026 to now"] },
          { label: "Team", lines: ["Me, and one founder"] },
          { label: "Built with", lines: ["Claude Code, Next.js", "Tailwind"] },
        ]}
      >
        <MorphHero slug="cove">
          <div style={{ aspectRatio: "16 / 9", borderRadius: 12, overflow: "hidden" }}>
            <LoopVideo src="/creating-a-booking-demo.mp4" label="Creating a booking in Cove" eager />
          </div>
        </MorphHero>
      </CaseHeader>

      {/* ── Problem ── */}
      <Block
        id="problem"
        label="Problem"
        heading="Service businesses run on text threads and gut instinct"
        media={
          <Panel>
            <ProblemCards />
          </Panel>
        }
      >
        <p>Enterprise CRMs are too complex, and generic tools don&apos;t account for routing, dispatching employees, or getting paid job by job. The owner is usually also the scheduler, the salesperson, and the technician.</p>
        <p>They need software that thinks the way they do.</p>
      </Block>

      {/* ── Design system ── */}
      <Block
        id="design-system"
        label="Design system"
        heading="Built in code first"
        media={
          <>
            <Panel>
              <TokenSheet />
            </Panel>
            <Caption>Every value lives in one token file, as CSS variables.</Caption>
          </>
        }
      >
        <p>Instead of designing in Figma and handing off to a developer, I built the design system directly in code with Claude Code, so every decision was testable in the real product instead of approximated in a mockup.</p>
        <p>A token file defines every color, spacing value, radius, and shadow as CSS variables, and the components are built on shadcn/ui with Tailwind mapped to those tokens.</p>
      </Block>

      {/* ── Product ── */}
      <Block id="product" label="Product" heading="The state of the business in under ten seconds">
        <p>Cove covers the whole operational surface of a service business: scheduling, clients, payments, team communication, and business intelligence. Every screen was designed around one rule: the owner should understand where their business stands in under ten seconds.</p>
      </Block>
      {PRODUCT.map((f) => (
        <FeatureBlock key={f.label} f={f} />
      ))}

      {/* ── Intelligence ── */}
      <Block id="intelligence" label="Intelligence" heading="AI in three places, invisible everywhere else">
        <p>The original scope had AI on every page and every action. We cut it to three moments where it saves real time. Every feature that didn&apos;t survive the cut was removed because it added decisions for the owner instead of removing them.</p>
      </Block>
      {AI.map((f) => (
        <FeatureBlock key={f.label} f={f} />
      ))}

      {/* ── Reflection ── */}
      <Block id="reflection" label="Reflection" heading="The hardest decisions were about what to leave out">
        <p>The original scope was enormous. Getting to a focused product meant constantly asking which screen matters most and which interaction does the most work. The AI was the sharpest version of that question: every AI touchpoint that shipped earned its place by removing a real decision for the owner, not because it was technically possible.</p>
      </Block>

      <Block label="Next" heading="What I'd build next">
        <p>A mobile companion app for employees in the field, a booking portal for clients, and a live Supabase backend in place of the seed data.</p>
      </Block>

      <div style={{ marginTop: 128 }}>
        <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} nextHref="/writingprocess" nextLabel="Writing Process Redesign" />
      </div>

      <style>{`
        .cv-problems { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; width: min(620px, 100%); }
        .cv-problem { display: grid; gap: 18px; align-content: space-between; min-height: 132px; padding: 18px 20px; border-radius: 14px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
        .cv-problem span { font-size: 12px; color: ${ACCENT}; font-variant-numeric: tabular-nums; }
        .cv-problem p { margin: 0; font-size: 16px; line-height: 1.4; color: #171717; }

        .cv-sheet { width: min(760px, 100%); padding: clamp(20px, 4vw, 36px); border-radius: 14px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); font-family: ${SANS}; }
        .cv-sheet p { margin: 0; }
        .cv-ramp { display: flex; gap: 6px; }
        .cv-swatch { flex: 1; min-width: 0; }
        .cv-semantic { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
        .cv-scales { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 32px; }
        .cv-scales > div { border-top: 1px solid ${HAIR}; }

        @media (max-width: 760px) {
          .cv-problems { grid-template-columns: minmax(0, 1fr); }
          .cv-problem { min-height: 0; }
          .cv-ramp { overflow-x: auto; scrollbar-width: none; }
          .cv-ramp::-webkit-scrollbar { display: none; }
          .cv-swatch { flex: 0 0 30px; }
          .cv-semantic { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cv-scales { grid-template-columns: minmax(0, 1fr); }
        }
      `}</style>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={COVE_SECTIONS} accentColor={ACCENT} />
      <CaseStudyNav sections={COVE_SECTIONS} accentColor={ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
