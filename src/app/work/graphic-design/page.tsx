import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDisciplineBySlug, graphicProjects } from "@/data/portfolioData";
import { WorkArchiveView } from "@/components/WorkArchiveView";

export const metadata: Metadata = {
  title: "Graphic Design",
  description:
    "Explore brand identities, campaign posters, flyers, and visual storytelling by Ebenezer Ato Arthur.",
};

export default function GraphicDesignWorkPage() {
  const discipline = getDisciplineBySlug("graphic-design");
  if (!discipline) {
    notFound();
  }

  return <WorkArchiveView discipline={discipline} projects={graphicProjects} />;
}
