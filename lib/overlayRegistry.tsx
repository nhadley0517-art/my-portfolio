import type { OverlayRegistry } from "@/components/BentoOverlay";
import ArchiveProjectPage from "@/components/ArchiveProjectPage";
import { ARCHIVE_PROJECTS } from "@/lib/archiveProjectsData";
import { CaseStudySidePanel } from "@/components/CaseStudyShell";
import No2Content, { NO2_SECTIONS, ACCENT as NO2_ACCENT } from "@/app/no2/No2Content";
import CoveContent, { COVE_SECTIONS, ACCENT as COVE_ACCENT } from "@/app/cove/CoveContent";
import WritingProcessContent, { WP_SECTIONS, ACCENT as WP_ACCENT } from "@/app/writingprocess/WritingProcessContent";
import WritingPost from "@/components/WritingPost";
import HRBlockContent from "@/components/HRBlockContent";
import { HRB_ACCENT, HRB_SECTIONS } from "@/lib/hrBlockData";
import WritingIndex from "@/components/WritingIndex";
import DrivewayContent, { DRIVEWAY_ACCENT, DRIVEWAY_SECTIONS, DRIVEWAY_SLUG } from "@/components/DrivewayContent";
import { POSTS } from "@/content/posts";
import RealContent, { REAL_ACCENT, REAL_SECTIONS, REAL_SLUG } from "@/components/cases/RealContent";
import MiahContent, { MIAH_ACCENT, MIAH_SECTIONS, MIAH_SLUG } from "@/components/cases/MiahContent";
import ActivelyContent, { ACTIVELY_ACCENT, ACTIVELY_SECTIONS, ACTIVELY_SLUG } from "@/components/cases/ActivelyContent";
import ReasonContent, { REASON_ACCENT, REASON_SECTIONS, REASON_SLUG } from "@/app/reason/ReasonContent";
import UnivoContent, { UNIVO_ACCENT, UNIVO_SECTIONS, UNIVO_SLUG } from "@/components/cases/UnivoContent";

/** Everything on the home page that opens into an overlay and deserves its
 *  own URL. Defined once at module scope so the provider's identity checks
 *  stay stable, and so a deep link (?p=cove) can rebuild the right content
 *  on first load without the component that normally opens it being involved.
 *
 *  Ephemeral things — dome posters, experience cards — deliberately stay out
 *  of here: they open through `open()` and leave the URL untouched. */
export const OVERLAY_REGISTRY: OverlayRegistry = {
  no2: {
    variant: "wide",
    render: ({ close }) => <No2Content variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={NO2_SECTIONS} accentColor={NO2_ACCENT} fullscreen={fullscreen} />,
  },
  cove: {
    variant: "wide",
    render: ({ close }) => <CoveContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={COVE_SECTIONS} accentColor={COVE_ACCENT} fullscreen={fullscreen} />,
  },
  "hr-block": {
    variant: "wide",
    render: ({ close }) => <HRBlockContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={HRB_SECTIONS} accentColor={HRB_ACCENT} fullscreen={fullscreen} />,
  },
  "writing-process": {
    variant: "wide",
    render: ({ close }) => <WritingProcessContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={WP_SECTIONS} accentColor={WP_ACCENT} fullscreen={fullscreen} />,
  },
  ...Object.fromEntries(
    ARCHIVE_PROJECTS.map((project) => [
      project.slug,
      {
        variant: "card" as const,
        render: ({ close }: { close: () => void }) => (
          <ArchiveProjectPage project={project} variant="overlay" onClose={close} />
        ),
      },
    ])
  ),
  // Overrides the generic "card" entry the spread above just generated for
  // this same slug — object literals keep the last value for a repeated key.
  [DRIVEWAY_SLUG]: {
    variant: "wide",
    // A featured case study on the shared kit, not the generic archive page.
    render: ({ close }) => <DrivewayContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={DRIVEWAY_SECTIONS} accentColor={DRIVEWAY_ACCENT} fullscreen={fullscreen} />,
  },
  // The rest of the work, rebuilt on the same kit as the main case studies.
  [REAL_SLUG]: {
    variant: "wide",
    render: ({ close }) => <RealContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={REAL_SECTIONS} accentColor={REAL_ACCENT} fullscreen={fullscreen} />,
  },
  [MIAH_SLUG]: {
    variant: "wide",
    render: ({ close }) => <MiahContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={MIAH_SECTIONS} accentColor={MIAH_ACCENT} fullscreen={fullscreen} />,
  },
  [ACTIVELY_SLUG]: {
    variant: "wide",
    render: ({ close }) => <ActivelyContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={ACTIVELY_SECTIONS} accentColor={ACTIVELY_ACCENT} fullscreen={fullscreen} />,
  },
  [UNIVO_SLUG]: {
    variant: "wide",
    render: ({ close }) => <UnivoContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={UNIVO_SECTIONS} accentColor={UNIVO_ACCENT} fullscreen={fullscreen} />,
  },
  [REASON_SLUG]: {
    variant: "wide",
    render: ({ close }) => <ReasonContent variant="overlay" onClose={close} />,
    sidePanel: ({ fullscreen }) => <CaseStudySidePanel sections={REASON_SECTIONS} accentColor={REASON_ACCENT} fullscreen={fullscreen} />,
  },
  writing: {
    variant: "card",
    render: () => <WritingIndex />,
  },
  // Namespaced so a post can never collide with a project slug.
  ...Object.fromEntries(
    POSTS.map((post) => [
      `writing/${post.slug}`,
      {
        // Posts read like the case studies: the wide shell, plus the side nav
        // when a post lists its sections.
        variant: "wide" as const,
        render: ({ close }: { close: () => void }) => <WritingPost post={post} onClose={close} />,
        ...(post.sections
          ? { sidePanel: ({ fullscreen }: { fullscreen: boolean }) => <CaseStudySidePanel sections={post.sections!} accentColor="#171717" fullscreen={fullscreen} /> }
          : {}),
      },
    ])
  ),
};
