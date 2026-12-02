import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDisciplineBySlug, uiuxProjects } from "@/data/portfolioData";
import { WorkArchiveView } from "@/components/WorkArchiveView";

export const metadata: Metadata = {
  title: "UI/UX Design",
  description:
    "Explore UI/UX design case studies, web and mobile interfaces, and Figma prototypes by Ebenezer Ato Arthur.",
};

export default function UiUxWorkPage() {
  const discipline = getDisciplineBySlug("ui-ux");
  if (!discipline) {
    notFound();
  }

  return <WorkArchiveView discipline={discipline} projects={uiuxProjects} />;
}
