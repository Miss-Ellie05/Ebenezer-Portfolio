"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Image as ImageIcon,
  Layers,
  Play,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import {
  disciplines,
  DisciplineInfo,
  ProjectItem,
} from "@/data/portfolioData";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FadeUpReveal, HeroEnter } from "./MotionPrimitives";

interface WorkArchiveViewProps {
  discipline: DisciplineInfo;
  projects: ProjectItem[];
}

function getEmbedUrl(url: string): { type: "iframe" | "video"; src: string } {
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
    };
  }

  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  return { type: "video", src: url };
}

function getAspectClass(ratio?: ProjectItem["aspectRatio"]): string {
  switch (ratio) {
    case "portrait":
      return "aspect-[4/4.5]";
    case "square":
      return "aspect-square";
    case "landscape":
    default:
      return "aspect-[16/10]";
  }
}

function PlaceholderVisual({
  disciplineSlug,
  project,
}: {
  disciplineSlug: DisciplineInfo["slug"];
  project: ProjectItem;
}) {
  const Icon =
    disciplineSlug === "video-editing"
      ? Clapperboard
      : disciplineSlug === "graphic-design"
        ? Layers
        : ImageIcon;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F7F7] via-[#F2F4F2] to-[#EAEFEA] dark:from-[#121D16] dark:via-[#142219] dark:to-[#18291E] p-6 text-center">
      {/* Subtle architectural frame */}
      <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD4CD] dark:border-[#2C4434] bg-white/55 dark:bg-[#0D1510]/55 px-5 py-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2C4C32] text-[#F5A623] shadow-sm">
          <Icon className="h-5 w-5" />
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F5A623]/18 dark:bg-[#F5A623]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1E2420] dark:text-[#F5A623]">
          <Sparkles className="h-3 w-3 text-[#2C4C32] dark:text-[#F5A623]" />
          <span>Coming Soon • Project Slot</span>
        </span>

        <p className="mt-2.5 text-xs text-[#5A635D] dark:text-[#A7B5AC] max-w-[240px] leading-relaxed">
          {project.client ?? "Project Slot"} — Ready to populate from{" "}
          <code className="rounded bg-[#2C4C32]/8 dark:bg-[#2C4C32]/40 px-1.5 py-0.5 text-[11px] font-medium text-[#2C4C32] dark:text-[#F5A623]">
            portfolioData.ts
          </code>
        </p>
      </div>
    </div>
  );
}

export function WorkArchiveView({
  discipline,
  projects,
}: WorkArchiveViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeCollection, setActiveCollection] = useState<string>("All");

  // Compute filter collections when items define a collection tag
  const collections = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of projects) {
      if (item.collection) {
        counts.set(item.collection, (counts.get(item.collection) ?? 0) + 1);
      }
    }
    if (counts.size === 0) return [];
    return [
      { label: "All", count: projects.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCollection === "All") return projects;
    return projects.filter((p) => p.collection === activeCollection);
  }, [projects, activeCollection]);

  const previewableProjects = useMemo(
    () =>
      filteredProjects.filter(
        (p) => Boolean(p.thumbnailUrl || p.videoUrl || p.caseStudyDetails)
      ),
    [filteredProjects]
  );

  const selectedIndex = useMemo(() => {
    if (!selectedProject) return -1;
    return previewableProjects.findIndex((p) => p.id === selectedProject.id);
  }, [previewableProjects, selectedProject]);

  const canNavigatePrev = selectedIndex > 0;
  const canNavigateNext =
    selectedIndex >= 0 && selectedIndex < previewableProjects.length - 1;

  // Keyboard navigation inside lightbox modal
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowLeft" && selectedIndex > 0) {
        setSelectedProject(previewableProjects[selectedIndex - 1]);
      } else if (
        e.key === "ArrowRight" &&
        selectedIndex >= 0 &&
        selectedIndex < previewableProjects.length - 1
      ) {
        setSelectedProject(previewableProjects[selectedIndex + 1]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, selectedIndex, previewableProjects]);

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#0D1510]">
      <Navbar />

      <main className="flex-1">
        {/* Archive Header */}
        <section className="pt-8 pb-10 md:pt-12 md:pb-14 border-b border-[#ECEEED] dark:border-[#203026]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <HeroEnter>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <Link
                  href="/#work"
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#F7F7F7] dark:bg-[#152119] border border-[#E5EAE6] dark:border-[#24362A] px-4 py-2 text-sm font-semibold text-[#1E2420] dark:text-[#F2F6F3] transition-all hover:bg-[#2C4C32] dark:hover:bg-[#F5A623] hover:text-white dark:hover:text-[#1E2420] hover:border-[#2C4C32] dark:hover:border-[#F5A623]"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  <span>Back to Home</span>
                </Link>

                {/* Quick Discipline Switcher */}
                <div className="flex flex-wrap items-center gap-2">
                  {disciplines.map((item) => {
                    const isCurrent = item.slug === discipline.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={item.href}
                        className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                          isCurrent
                            ? "bg-[#2C4C32] dark:bg-[#F5A623] text-white dark:text-[#1E2420] shadow-sm"
                            : "bg-[#F7F7F7] dark:bg-[#152119] text-[#5A635D] dark:text-[#A7B5AC] border border-[#E5EAE6] dark:border-[#24362A] hover:text-[#1E2420] dark:hover:text-[#F2F6F3] hover:border-[#2C4C32]/30 dark:hover:border-[#F5A623]/40"
                        }`}
                      >
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </HeroEnter>

            <HeroEnter delay={0.08}>
              <div className="mt-8 md:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-3xl">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                    <span className="h-[2px] w-5 bg-[#F5A623]" />
                    <span>{discipline.archiveEyebrow}</span>
                  </p>
                  <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#1E2420] dark:text-[#F2F6F3] tracking-tight mt-2">
                    {discipline.title}
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-[#5A635D] dark:text-[#A7B5AC] leading-relaxed">
                    {discipline.archiveSubtitle}
                  </p>
                </div>

                <div className="inline-flex w-fit items-center gap-2.5 rounded-2xl bg-[#F7F7F7] dark:bg-[#152119] border border-[#E5EAE6] dark:border-[#24362A] px-4 py-2.5 text-xs sm:text-sm">
                  <span className="font-heading font-extrabold text-lg text-[#2C4C32] dark:text-[#F5A623]">
                    {filteredProjects.length}
                  </span>
                  <span className="font-medium text-[#5A635D] dark:text-[#A7B5AC]">
                    {filteredProjects.length === 1 ? "Project" : "Projects"}{" "}
                    {activeCollection !== "All" ? `in ${activeCollection}` : "Featured"}
                  </span>
                </div>
              </div>
            </HeroEnter>

            {/* Optional Collection Filter Bar (shown on Graphic Design, etc.) */}
            {collections.length > 0 && (
              <HeroEnter delay={0.14}>
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  {collections.map((col) => {
                    const isActive = activeCollection === col.label;
                    return (
                      <button
                        key={col.label}
                        type="button"
                        onClick={() => setActiveCollection(col.label)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          isActive
                            ? "bg-[#F5A623] text-[#1E2420] shadow-sm"
                            : "bg-[#F7F7F7] dark:bg-[#152119] text-[#5A635D] dark:text-[#A7B5AC] border border-[#E5EAE6] dark:border-[#24362A] hover:text-[#1E2420] dark:hover:text-[#F2F6F3] hover:border-[#2C4C32]/30 dark:hover:border-[#F5A623]/40"
                        }`}
                      >
                        <span>{col.label}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                            isActive
                              ? "bg-[#1E2420]/12 text-[#1E2420]"
                              : "bg-white dark:bg-[#0D1510] text-[#5A635D] dark:text-[#A7B5AC]"
                          }`}
                        >
                          {col.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </HeroEnter>
            )}
          </div>
        </section>

        {/* Project Grid */}
        <section className="py-12 md:py-16 bg-white dark:bg-[#0D1510]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div
              className={`grid gap-6 ${
                filteredProjects.length >= 6
                  ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1 md:grid-cols-2"
              }`}
            >
              {filteredProjects.map((project, index) => {
                const hasVideo = Boolean(project.videoUrl);
                const hasImage = Boolean(project.thumbnailUrl);
                const hasDetails = Boolean(
                  project.caseStudyDetails ||
                    project.videoUrl ||
                    project.thumbnailUrl
                );

                return (
                  <FadeUpReveal
                    key={project.id}
                    delay={Math.min(index * 0.04, 0.24)}
                  >
                    <motion.article
                      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-[#F7F7F7] dark:bg-[#152119] border border-[#E7EBE8] dark:border-[#24362A] transition-all duration-300 hover:bg-white dark:hover:bg-[#1A2920] hover:border-[#2C4C32]/25 dark:hover:border-[#F5A623]/40 hover:shadow-xl hover:shadow-[#2C4C32]/6 dark:hover:shadow-black/45"
                    >
                      {/* Media / Preview Area */}
                      <div
                        className={`relative w-full overflow-hidden border-b border-[#E7EBE8] dark:border-[#24362A] ${getAspectClass(
                          project.aspectRatio
                        )}`}
                      >
                        {hasVideo && !hasImage ? (
                          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#1E2420] text-white p-6">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="group/play flex h-16 w-16 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420] shadow-xl transition-transform duration-200 hover:scale-105 cursor-pointer"
                              aria-label={`Play ${project.title}`}
                            >
                              <Play className="h-6 w-6 fill-current ml-0.5" />
                            </button>
                            <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-white/80">
                              Click to Watch Preview
                            </span>
                          </div>
                        ) : hasImage && project.thumbnailUrl ? (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            aria-label={`Preview ${project.title}`}
                            className="relative block h-full w-full text-left cursor-pointer"
                          >
                            <Image
                              src={project.thumbnailUrl}
                              alt={project.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                                project.imageFit === "contain"
                                  ? "object-contain bg-[#141715]"
                                  : "object-cover"
                              } ${
                                project.imagePosition === "top"
                                  ? "object-top"
                                  : "object-center"
                              }`}
                            />
                            {hasVideo ? (
                              <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/35">
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420] shadow-lg">
                                  <Play className="h-5 w-5 fill-current ml-0.5" />
                                </span>
                              </span>
                            ) : (
                              <>
                                <span className="pointer-events-none absolute inset-0 bg-[#1E2420]/0 transition-colors duration-300 group-hover:bg-[#1E2420]/15" />
                                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#1E2420]/85 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-xs shadow-md transition-opacity duration-200 group-hover:opacity-100">
                                  <ZoomIn className="h-3.5 w-3.5 text-[#F5A623]" />
                                  <span>Preview</span>
                                </span>
                              </>
                            )}
                          </button>
                        ) : (
                          <PlaceholderVisual
                            disciplineSlug={discipline.slug}
                            project={project}
                          />
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#2C4C32] dark:text-[#F5A623]">
                              {project.subtitle}
                            </span>
                            <span className="rounded-full bg-white dark:bg-[#0D1510] border border-[#E3E7E4] dark:border-[#24362A] px-2.5 py-0.5 font-medium text-[#5A635D] dark:text-[#A7B5AC]">
                              {project.year}
                            </span>
                          </div>

                          <h2 className="font-heading font-bold text-lg sm:text-xl text-[#1E2420] dark:text-[#F2F6F3] mt-3 leading-snug">
                            {project.title}
                          </h2>

                          <p className="mt-2 text-sm text-[#5A635D] dark:text-[#A7B5AC] leading-relaxed line-clamp-3">
                            {project.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-white dark:bg-[#0D1510] border border-[#E5EAE6] dark:border-[#24362A] px-2.5 py-0.5 text-[11px] font-medium text-[#1E2420] dark:text-[#DCE6DF]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Card Footer Actions */}
                        <div className="mt-5 pt-4 border-t border-[#E6EAE7] dark:border-[#24362A] flex flex-wrap items-center justify-between gap-3">
                          {hasDetails ? (
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2C4C32] dark:text-[#F5A623] hover:text-[#F5A623] dark:hover:text-white transition-colors cursor-pointer"
                            >
                              <span>
                                {hasVideo
                                  ? "Watch Preview & Brief"
                                  : project.caseStudyDetails
                                    ? "View Case Study Brief"
                                    : "View Full Visual"}
                              </span>
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          ) : (
                            <span className="text-xs font-medium text-[#5A635D] dark:text-[#A7B5AC]">
                              Ready for media upload
                            </span>
                          )}

                          {project.caseStudyUrl ? (
                            <a
                              href={project.caseStudyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[#2C4C32] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#223C27] transition-colors"
                            >
                              <span>External Link</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#F5A623]" />
                            </a>
                          ) : (
                            <Link
                              href="/#contact"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A635D] dark:text-[#A7B5AC] hover:text-[#2C4C32] dark:hover:text-[#F5A623] transition-colors"
                            >
                              <span>Inquire</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  </FadeUpReveal>
                );
              })}
            </div>

            {/* Bottom Forest-Green Archive CTA Banner */}
            <FadeUpReveal delay={0.1}>
              <div className="mt-14 rounded-3xl bg-[#2C4C32] dark:bg-[#142718] dark:border dark:border-[#243B29] px-6 py-9 sm:px-10 sm:py-11 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl shadow-[#2C4C32]/10 dark:shadow-black/40">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                    Available for Collaborations
                  </p>
                  <h2 className="font-heading font-bold text-2xl sm:text-3xl mt-1.5">
                    Need {discipline.title} for your next launch?
                  </h2>
                  <p className="text-sm sm:text-base text-[#DCE6DF] mt-2 max-w-xl">
                    Let&apos;s discuss your goals and craft visuals or digital
                    experiences tailored to your audience.
                  </p>
                </div>

                <Link
                  href="/#contact"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-6 py-3.5 text-sm font-bold text-[#1E2420] shadow-md transition-all hover:bg-[#f7b546] hover:-translate-y-0.5"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeUpReveal>
          </div>
        </section>
      </main>

      <Footer />

      {/* Project Quick-Preview Lightbox Modal with Prev/Next Navigation */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2420]/75 backdrop-blur-xs p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#152119] p-6 sm:p-8 shadow-2xl border border-[#E7EBE8] dark:border-[#24362A]"
            >
              {/* Modal Top Toolbar */}
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                  {selectedProject.subtitle} • {selectedProject.year}
                </p>

                <div className="flex items-center gap-2">
                  {previewableProjects.length > 1 && selectedIndex >= 0 && (
                    <div className="flex items-center gap-1.5 mr-1">
                      <button
                        type="button"
                        disabled={!canNavigatePrev}
                        onClick={() =>
                          canNavigatePrev &&
                          setSelectedProject(
                            previewableProjects[selectedIndex - 1]
                          )
                        }
                        aria-label="Previous project"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F7F7] dark:bg-[#1E2E24] text-[#1E2420] dark:text-[#F2F6F3] disabled:opacity-35 hover:bg-[#2C4C32] dark:hover:bg-[#F5A623] hover:text-white dark:hover:text-[#1E2420] transition-colors cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="text-xs font-semibold text-[#5A635D] dark:text-[#A7B5AC] px-1">
                        {selectedIndex + 1} / {previewableProjects.length}
                      </span>
                      <button
                        type="button"
                        disabled={!canNavigateNext}
                        onClick={() =>
                          canNavigateNext &&
                          setSelectedProject(
                            previewableProjects[selectedIndex + 1]
                          )
                        }
                        aria-label="Next project"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F7F7] dark:bg-[#1E2E24] text-[#1E2420] dark:text-[#F2F6F3] disabled:opacity-35 hover:bg-[#2C4C32] dark:hover:bg-[#F5A623] hover:text-white dark:hover:text-[#1E2420] transition-colors cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F7F7] dark:bg-[#1E2E24] text-[#1E2420] dark:text-[#F2F6F3] hover:bg-[#2C4C32] dark:hover:bg-[#F5A623] hover:text-white dark:hover:text-[#1E2420] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3
                id="modal-project-title"
                className="font-heading font-bold text-2xl sm:text-3xl text-[#1E2420] dark:text-[#F2F6F3] mt-2"
              >
                {selectedProject.title}
              </h3>

              {/* Video or Image Preview Inside Modal */}
              {selectedProject.videoUrl && (
                <div className="mt-5 overflow-hidden rounded-2xl bg-[#0D1510] border border-[#E7EBE8] dark:border-[#24362A]">
                  {(() => {
                    const embed = getEmbedUrl(selectedProject.videoUrl);
                    return embed.type === "iframe" ? (
                      <div className="aspect-video w-full">
                        <iframe
                          src={embed.src}
                          title={selectedProject.title}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <video
                        key={embed.src}
                        src={embed.src}
                        poster={selectedProject.thumbnailUrl}
                        controls
                        autoPlay
                        playsInline
                        className="mx-auto max-h-[62vh] w-full object-contain"
                      />
                    );
                  })()}
                </div>
              )}

              {!selectedProject.videoUrl && selectedProject.thumbnailUrl && (
                <div className="mt-5 max-h-[60vh] overflow-y-auto rounded-2xl border border-[#E7EBE8] dark:border-[#24362A] bg-[#F7F7F7] dark:bg-[#0D1510]">
                  <Image
                    src={selectedProject.thumbnailUrl}
                    alt={selectedProject.title}
                    width={1400}
                    height={1400}
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}

              <p className="mt-5 text-sm sm:text-base text-[#5A635D] dark:text-[#A7B5AC] leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.caseStudyDetails && (
                <div className="mt-6 space-y-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#0D1510] p-5 border border-[#E7EBE8] dark:border-[#24362A]">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C4C32] dark:text-[#F5A623]">
                      The Challenge
                    </h4>
                    <p className="mt-1 text-sm text-[#5A635D] dark:text-[#A7B5AC] leading-relaxed">
                      {selectedProject.caseStudyDetails.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C4C32] dark:text-[#F5A623]">
                      Creative Direction
                    </h4>
                    <p className="mt-1 text-sm text-[#5A635D] dark:text-[#A7B5AC] leading-relaxed">
                      {selectedProject.caseStudyDetails.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C4C32] dark:text-[#F5A623]">
                      Deliverables
                    </h4>
                    <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.caseStudyDetails.deliverables.map(
                        (item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm text-[#1E2420] dark:text-[#DCE6DF]"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#F5A623] shrink-0" />
                            <span>{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E7EBE8] dark:border-[#24362A]">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F7F7F7] dark:bg-[#0D1510] border border-transparent dark:border-[#24362A] px-3 py-1 text-xs font-medium text-[#1E2420] dark:text-[#DCE6DF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {selectedProject.caseStudyUrl ? (
                  <a
                    href={selectedProject.caseStudyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2C4C32] dark:bg-[#F5A623] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#1E2420] hover:bg-[#223C27] dark:hover:bg-[#f7b546] transition-colors"
                  >
                    <span>Open Full Case Study</span>
                    <ArrowUpRight className="h-4 w-4 text-[#F5A623] dark:text-[#1E2420]" />
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2C4C32] dark:bg-[#F5A623] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#1E2420] hover:bg-[#223C27] dark:hover:bg-[#f7b546] transition-colors"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="h-4 w-4 text-[#F5A623] dark:text-[#1E2420]" />
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
