import type { Metadata } from "next";
import DrivewayContent from "@/components/DrivewayContent";
import { OverlayRedirect } from "@/components/CaseStudyShell";
import { getArchiveProject } from "@/lib/archiveProjectsData";

const project = getArchiveProject("sales-dashboard")!;

export const metadata: Metadata = {
  title: `${project.title} — Noah Hadley`,
  description: project.oneLiner,
};

export default function SalesDashboardPage() {
  return (
    <>
      <OverlayRedirect slug="sales-dashboard" />
      <DrivewayContent />
    </>
  );
}
