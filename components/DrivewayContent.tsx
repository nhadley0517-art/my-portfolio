"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MorphHero, { AfterLanding } from "@/components/MorphHero";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, LoopVideo, Panel } from "@/components/case/kit";

/* Driveway Auto Spa's sales dashboard, on the shared case study kit. One
 * screen recording of the live product is cut into a clip per feature
 * (public/driveway), so each block shows exactly the part it talks about. */

export const DRIVEWAY_SLUG = "sales-dashboard";
export const DRIVEWAY_ACCENT = "#FD8973";
export const DRIVEWAY_SECTIONS = [
  { id: "problem", label: "Problem" },
  { id: "product", label: "Product" },
  { id: "under-the-hood", label: "Under the hood" },
];

/** A feature: the clip of it on a panel, with a caption. */
function Clip({ src, label, caption }: { src: string; label: string; caption: string }) {
  return (
    <>
      <Panel flush>
        <LoopVideo src={src} label={label} />
      </Panel>
      <Caption>{caption}</Caption>
    </>
  );
}

export default function DrivewayContent({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={DRIVEWAY_ACCENT}>
      <CaseHeader
        year="Live"
        title="Driveway Auto Spa"
        summary="A sales dashboard for a detailing business, connected to its CRM. It gives the owner and his team a live view of bookings, ad performance, and revenue."
        lede="I designed and built it on my own in three days. The business runs on it today."
        facts={[
          { label: "Role", lines: ["Design and development"] },
          { label: "Team", lines: ["Solo, with the owner"] },
          { label: "Timeline", lines: ["3 days"] },
          { label: "Built with", lines: ["Next.js, Supabase", "Vercel, GoHighLevel"] },
        ]}
      >
        {/* The home page thumbnail's own video, so it can fly straight in. */}
        <MorphHero slug={DRIVEWAY_SLUG} same>
          <div style={{ aspectRatio: "16 / 9", borderRadius: 12, overflow: "hidden" }}>
            <LoopVideo src="/dwautospademo.mp4" label="The Driveway Auto Spa dashboard" eager />
          </div>
        </MorphHero>
      </CaseHeader>

      <AfterLanding slug={DRIVEWAY_SLUG}>
        {/* ── Problem ── */}
        <Block id="problem" label="Problem" heading="The sales side lived in spreadsheets and gut feeling">
          <p>Driveway Auto Spa already ran GoHighLevel as its CRM, but sales still lived across spreadsheets, calendar bookings, and instinct. The owner, a friend of mine, needed one place to answer the questions that shape his day.</p>
          <p>What did we book this month? What&apos;s still unrealized? Are the ads paying off? Which services and which salespeople are bringing in the money?</p>
        </Block>

        {/* ── Product ── */}
        <Block
          id="product"
          label="Approach"
          heading="Revenue counts when a customer books"
          media={<Clip src="/driveway/overview.mp4" label="The overview screen" caption="The overview, built around how the owner thinks." />}
        >
          <p>That&apos;s how the owner thinks about his business, so that&apos;s how the dashboard counts it: booked revenue first, with what&apos;s been realized and what&apos;s still pending right beside it. He and his team use it from their phones between customers.</p>
        </Block>

        <Block
          label="Dashboard"
          heading="Every number he asks about, on one screen"
          media={<Clip src="/driveway/filters.mp4" label="Filtering the overview" caption="Filtering by period and by salesperson." />}
        >
          <p>Booked revenue, realized against unrealized, return on ad spend, conversion rate, acquisition cost, average ticket, and pace against the monthly target. Filters narrow it to a period or a single salesperson.</p>
        </Block>

        <Block
          label="Calendar"
          heading="A month of revenue at a glance"
          media={<Clip src="/driveway/calendar.mp4" label="The booking calendar" caption="Busy days show up as shapes, not rows." />}
        >
          <p>Bookings land on a calendar, so the shape of the month is visible without reading a single row.</p>
        </Block>

        <Block
          label="Bookings"
          heading="One ticket, several services"
          media={<Clip src="/driveway/bookings.mp4" label="Adding a booking" caption="A booking with more than one service on it." />}
        >
          <p>A customer often books paint protection and window tint together. One ticket can hold several services, so revenue is credited to each one accurately.</p>
        </Block>

        <Block
          label="Ad spend"
          heading="Set the budget once"
          media={<Clip src="/driveway/adspend.mp4" label="Ad spend and leads" caption="A daily budget that repeats on its own." />}
        >
          <p>The owner sets a daily ad budget once and it repeats, instead of typing the same number in every day. Leads and spend sit side by side, so return on ad spend is always current.</p>
        </Block>

        <Block
          label="Team"
          heading="Every salesperson sees their own numbers"
          media={<Clip src="/driveway/team.mp4" label="Sales targets and the team" caption="Targets for the month, and each person's pace." />}
        >
          <p>Salespeople get their own accounts and performance views, and the owner sets the targets. Row-level security keeps each person to the data they&apos;re meant to see.</p>
        </Block>

        {/* ── Under the hood ── */}
        <Block id="under-the-hood" label="Under the hood" heading="Deals flow in from the CRM on their own">
          <p>GoHighLevel automations do the data entry: a scheduled deal creates an unrealized booking, and a sold deal turns it into realized revenue.</p>
          <p>It installs to the home screen and works like an app. It&apos;s a private product, so it sits behind a sign-in.</p>
        </Block>

        <div style={{ marginTop: 128 }}>
          <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} />
        </div>
      </AfterLanding>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={DRIVEWAY_SECTIONS} accentColor={DRIVEWAY_ACCENT} />
      <CaseStudyNav sections={DRIVEWAY_SECTIONS} accentColor={DRIVEWAY_ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
