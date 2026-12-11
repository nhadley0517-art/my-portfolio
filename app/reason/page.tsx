import type { Metadata } from "next";
import ReasonContent from "./ReasonContent";

/* Unlisted on purpose: this case study is sent privately. Nothing on the site
 * links here, there's no overlay redirect like the other case studies have,
 * and it asks not to be indexed or followed. */
export const metadata: Metadata = {
  title: "Reworking the Activity panel in Reason | Noah Hadley",
  description: "A small change to how threads live in the right panel, so you always know where you are and what you can do.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "Reworking the Activity panel in Reason",
    description: "A small change to how threads live in the right panel, so you always know where you are and what you can do.",
    url: "/reason",
  },
};

export default function ReasonPage() {
  return <ReasonContent />;
}
