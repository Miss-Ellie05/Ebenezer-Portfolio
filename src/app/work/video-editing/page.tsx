import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDisciplineBySlug, videoProjects } from "@/data/portfolioData";
import { WorkArchiveView } from "@/components/WorkArchiveView";

export const metadata: Metadata = {
  title: "Content & Video Editing",
  description:
    "Explore short-form reels, commercial video edits, and motion content produced by Ebenezer Ato Arthur.",
};

export default function VideoEditingWorkPage() {
  const discipline = getDisciplineBySlug("video-editing");
  if (!discipline) {
    notFound();
  }

  return <WorkArchiveView discipline={discipline} projects={videoProjects} />;
}
