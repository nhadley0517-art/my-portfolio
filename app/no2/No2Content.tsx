"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MorphHero, { AfterLanding } from "@/components/MorphHero";
import PhoneScene from "@/components/PhoneScene";
import CaseStudyNav from "@/components/CaseStudyNav";
import { CaseStudyBottomNav, type CaseStudyContentProps } from "@/components/CaseStudyShell";
import { Block, Caption, CaseHeader, CasePage, Half, Pair, Panel, PanelRow } from "@/components/case/kit";
import { PhoneRecording } from "@/components/no2/ScreenShowcase";
import { AiCost, Baseline, DataMap, DiagramStyles, LogPaths, OnboardingGap, Shipping, Timeline } from "@/components/no2/diagrams";

export const NO2_SECTIONS = [
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "research", label: "Research" },
  { id: "decisions", label: "Decisions" },
  { id: "learnings", label: "Learnings" },
];

export const ACCENT = "#7EB77F";

// Through Next's image optimizer: the source PNG is 3.7MB.
const APP_PREVIEW_SRC = "/_next/image?url=%2Fapp-preview.png&w=1920&q=75";

/** A phone screenshot sitting on its panel, sized like the recordings. */
function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} style={{ display: "block", width: "min(220px, 70%)", borderRadius: "22px", boxShadow: "0 30px 50px -30px rgba(23,23,23,0.35)" }} />
  );
}

/** A small label above a phone, for before and after pairs. It sits in the
 *  panel's flow, centered over the phone, so it never covers it. */
function Tag({ children, tone }: { children: string; tone: "clay" | "green" }) {
  return (
    <span
      style={{
        marginBottom: 20,
        padding: "3px 9px",
        borderRadius: 6,
        fontSize: 12.5,
        fontWeight: 500,
        background: tone === "clay" ? "#F7EAE3" : "#E7F1E8",
        color: tone === "clay" ? "#B4573A" : "#2F5E3A",
      }}
    >
      {children}
    </span>
  );
}

export default function No2Content({ variant = "page", onClose }: CaseStudyContentProps) {
  const isOverlay = variant === "overlay";

  const body = (
    <CasePage accent={ACCENT}>
      <DiagramStyles />

      <CaseHeader
        year="2026 · Live on the App Store"
        title="No. 2"
        summary="A gut-health app I designed, built, and shipped on my own. It's live on the App Store, and people are logging with it right now."
        lede="It exists to give people a reason to pay attention to their gut before something forces them to."
        facts={[
          { label: "Role", lines: ["Design and development"] },
          { label: "Timeline", lines: ["Live since March 2026"] },
          { label: "Built with", lines: ["Supabase", "Claude Code"] },
        ]}
      >
        {/* The same three-phone scene as the home page thumbnail, so the
            thumbnail can fly straight into it. */}
        <MorphHero slug="no2" same>
          <div style={{ aspectRatio: "16 / 9", borderRadius: 12, overflow: "hidden" }}>
            <PhoneScene />
          </div>
        </MorphHero>
      </CaseHeader>

      <AfterLanding slug="no2">
        {/* ── Problem ── */}
        <Block
          id="problem"
          label="Problem"
          heading="Nobody tracks their gut until something feels off"
          media={
            <>
              <Panel>
                <Baseline />
              </Panel>
              <Caption>A baseline only helps if it already exists.</Caption>
            </>
          }
        >
          <p>Colorectal cancer is now the leading cancer killer of adults under 50 in the U.S. Yet there&apos;s no habit around tracking gut health: no baseline, nothing to compare against when something changes.</p>
          <p>The apps that exist are either cold and clinical, or too vague to be useful.</p>
        </Block>

        {/* ── Solution ── */}
        <Block
          id="solution"
          label="Solution"
          heading="Six screens, each with one job"
          media={
            <Panel flush>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={APP_PREVIEW_SRC} alt="No. 2 on the App Store" style={{ aspectRatio: "2592 / 1676" }} />
            </Panel>
          }
        >
          <p>Everything below is recorded from the shipped app, not mocked up.</p>
        </Block>

        <Block
          label="Home"
          heading="Where you stand, before you tap anything"
          media={
            <>
              <Panel tall>
                <PhoneRecording src="/no2-demos/home.mp4" label="The home screen" />
              </Panel>
              <Caption>Today, at a glance.</Caption>
            </>
          }
        >
          <p>Your streak and your last log sit at the top, so opening the app answers the one question you have: am I on track today?</p>
        </Block>

        <Pair>
          <Half
            label="Log flow"
            heading="Logging that never feels like a form"
            media={
              <Panel tall>
                <PhoneRecording src="/no2-demos/logging.mp4" label="The log flow" width={230} />
              </Panel>
            }
          >
            <p>Pick a Bristol type, add symptoms if there are any, and you&apos;re done. Each step asks for one decision.</p>
          </Half>
          <Half
            label="Quick Log"
            heading="One tap when you already know"
            media={
              <Panel tall>
                <PhoneRecording src="/no2-demos/quicklog.mp4" label="Quick Log" width={230} />
              </Panel>
            }
          >
            <p>Most days people already know their type. Quick Log skips the flow: tap it and it&apos;s saved.</p>
          </Half>
        </Pair>

        <Pair>
          <Half
            label="History"
            heading="A month you can read at a glance"
            media={
              <Panel tall>
                <PhoneRecording src="/no2-demos/history.mp4" label="The history calendar" width={230} />
              </Panel>
            }
          >
            <p>Every log lands on a calendar, so patterns show up as shapes instead of numbers to remember.</p>
          </Half>
          <Half
            label="Insights"
            heading="Trends in plain language"
            media={
              <Panel tall>
                <PhoneRecording src="/no2-demos/insights.mp4" label="Insights" width={230} />
              </Panel>
            }
          >
            <p>Your Bristol average and discomfort trend, written the way you&apos;d say them, not a lab report.</p>
          </Half>
        </Pair>

        <Block
          label="Profile"
          heading="A report your doctor can actually use"
          media={
            <>
              <Panel tall>
                <PhoneRecording src="/no2-demos/profile.mp4" label="Profile and the doctor report" />
              </Panel>
              <Caption>Exporting the doctor report.</Caption>
            </>
          }
        >
          <p>Settings live here, along with an export that turns your history into a report you can bring to an appointment.</p>
        </Block>

        {/* ── Research ── */}
        <Block
          id="research"
          label="Research"
          heading="I'd never built a backend before this"
          media={
            <>
              <Panel>
                <DataMap />
              </Panel>
              <Caption>Accounts touch a server. Your logs never do.</Caption>
            </>
          }
        >
          <p>I knew Figma. I didn&apos;t know what an API key was, or why leaving one in a chat window was a problem. Supabase runs accounts now, and figuring out row-level security took longer than any screen in the app.</p>
          <p>One person&apos;s data has to be impossible for anyone else to see, not just hidden in the UI.</p>
        </Block>

        <Block
          label="Research"
          heading="Onboarding accidentally misled someone"
          media={
            <>
              <Panel>
                <OnboardingGap />
              </Panel>
              <div style={{ marginTop: 8 }}>
                <PanelRow>
                  <Panel tall>
                    <Tag tone="clay">Before</Tag>
                    <PhoneRecording src="/no2-demos/onboarding-before.mp4" label="Onboarding before" width={220} />
                  </Panel>
                  <Panel tall>
                    <Tag tone="green">After</Tag>
                    <PhoneRecording src="/no2-demos/onboarding.mp4" label="Onboarding after" width={220} />
                  </Panel>
                </PanelRow>
              </div>
              <Caption>Same questions, a different job: setting expectations instead of guessing at them.</Caption>
            </>
          }
        >
          <p>One onboarding question asked about diet, just to understand someone&apos;s situation. A user read it as &ldquo;so this tracks food too.&rdquo; It didn&apos;t, and they uninstalled feeling misled.</p>
          <p>That one was on me. I rebuilt onboarding around being honest about what the app does.</p>
        </Block>

        <Block
          label="Research"
          heading="Not everyone wants a form to log a poop"
          media={
            <>
              <Panel>
                <LogPaths />
              </Panel>
              <Caption>Same entry either way. One path assumes you already know.</Caption>
            </>
          }
        >
          <p>Some people know their type the second they&apos;re done. Making them tap through symptoms, frequency, and notes every time was friction nobody asked for. Quick Log is for them; the full flow is still there for everyone else.</p>
        </Block>

        {/* ── Decisions ── */}
        <Block
          id="decisions"
          label="Design decision"
          heading="AI insights would have cost money before they earned any"
          media={
            <>
              <Panel>
                <AiCost />
              </Panel>
              <Caption>So it didn&apos;t ship.</Caption>
            </>
          }
        >
          <p>The first plan ran every log through a model. At $0.003 a call, once a day, that&apos;s $11,000 a year at 10,000 users, before a single dollar of revenue. A rule-based engine on the phone costs nothing at any scale.</p>
          <p>Cutting AI from the first version made the app cheaper, faster to ship, and more honest about what it is.</p>
        </Block>

        <Block
          label="Design decision"
          heading="Streaks and history were my call, not a request"
          media={
            <>
              <PanelRow>
                <Panel tall>
                  <Shot src="/home-screen-first-iteration.png" alt="An early pass of the home screen" />
                </Panel>
                <Panel tall>
                  <Shot src="/calendar-screen-first-iteration.png" alt="An early pass of the history calendar" />
                </Panel>
              </PanelRow>
              <Caption>Early passes. The shipped versions are above.</Caption>
            </>
          }
        >
          <p>Daily-use health apps live or die on habit. A visible calendar and a small reward loop are a known way to keep people coming back, so I added them on judgment, not because someone asked.</p>
        </Block>

        {/* ── Learnings ── */}
        <Block
          id="learnings"
          label="Reflection"
          heading="Shipping isn't the finish line"
          media={
            <>
              <Panel>
                <Shipping />
              </Panel>
              <Caption>None of these were code problems. Every one stopped the release.</Caption>
            </>
          }
        >
          <p>The real feedback, like the onboarding uninstall, only shows up after launch. And every App Store submission has its own learning curve: credentials, media specs, review gates, all separate from writing code.</p>
        </Block>

        <Block
          label="Reflection"
          heading="Getting it live was the smallest part"
          media={
            <>
              <Panel>
                <Timeline />
              </Panel>
              <Caption>Getting it live took March. Getting it right took everything after.</Caption>
            </>
          }
        >
          <p>Launch took a month. Everything since, the design system, every screen redesigned, the new features, the onboarding rebuild, is what made it good.</p>
        </Block>

        <Block
          label="Where it is now"
          heading="Live, and doing what it set out to do"
          media={
            <Panel flush>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/app-review.png?v=2" alt="An App Store review of No. 2" />
            </Panel>
          }
        >
          <p>AI insights are still on the roadmap, once usage justifies the cost. Until then I&apos;m watching how people use streaks and history, and deciding what to build next from that, not from a guess.</p>
        </Block>

        <div style={{ marginTop: 128 }}>
          <CaseStudyBottomNav isOverlay={isOverlay} onClose={onClose} nextHref="/cove" nextLabel="Cove" />
        </div>
      </AfterLanding>
    </CasePage>
  );

  if (isOverlay) return <div className="cs-body">{body}</div>;

  return (
    <>
      <Nav sections={NO2_SECTIONS} accentColor={ACCENT} />
      <CaseStudyNav sections={NO2_SECTIONS} accentColor={ACCENT} card />
      <main className="pt-[72px] cs-body">{body}</main>
      <Footer />
    </>
  );
}
