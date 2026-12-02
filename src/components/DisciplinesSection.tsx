"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clapperboard, LayoutGrid, PenTool, Play } from "lucide-react";
import {
  disciplines,
  DisciplineInfo,
  projectsBySlug,
} from "@/data/portfolioData";
import { FadeUpReveal } from "./MotionPrimitives";

function DisciplineIcon({ iconKey }: { iconKey: DisciplineInfo["iconKey"] }) {
  switch (iconKey) {
    case "uiux":
      return <LayoutGrid className="h-5 w-5" />;
    case "graphic":
      return <PenTool className="h-5 w-5" />;
    case "video":
      return <Clapperboard className="h-5 w-5" />;
  }
}

export function DisciplinesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="py-16 md:py-24 bg-white dark:bg-[#0D1510] scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <FadeUpReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                <span className="h-[2px] w-5 bg-[#F5A623]" />
                <span>Selected Work</span>
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1E2420] dark:text-[#F2F6F3] tracking-tight mt-2">
                Disciplines I Specialize In
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5A635D] dark:text-[#A7B5AC] max-w-md leading-relaxed">
              Select a discipline below to explore curated case studies, visual
              systems, and motion reels.
            </p>
          </div>
        </FadeUpReveal>

        {/* Three Discipline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {disciplines.map((discipline, index) => {
            const categoryItems = projectsBySlug[discipline.slug];
            const publishedThumbs = categoryItems
              .filter((p) => Boolean(p.thumbnailUrl))
              .slice(0, 3);
            const publishedCount = categoryItems.filter(
              (p) => p.status === "published"
            ).length;

            return (
              <FadeUpReveal key={discipline.slug} delay={index * 0.08}>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <Link
                    href={discipline.href}
                    className="group flex h-full flex-col justify-between rounded-2xl bg-[#F7F7F7] dark:bg-[#152119] p-7 sm:p-8 border border-[#ECEEED] dark:border-[#24362A] transition-all duration-300 hover:bg-white dark:hover:bg-[#1A2920] hover:border-[#2C4C32]/25 dark:hover:border-[#F5A623]/40 hover:shadow-xl hover:shadow-[#2C4C32]/6 dark:hover:shadow-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C32] dark:focus-visible:ring-[#F5A623]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white dark:bg-[#1E2E24] border border-[#E5E9E6] dark:border-[#2B4033] text-[#2C4C32] dark:text-[#F5A623] shadow-xs transition-colors duration-300 group-hover:bg-[#2C4C32] dark:group-hover:bg-[#F5A623] group-hover:border-[#2C4C32] dark:group-hover:border-[#F5A623] group-hover:text-[#F5A623] dark:group-hover:text-[#1E2420]">
                          <DisciplineIcon iconKey={discipline.iconKey} />
                        </div>

                        <span className="rounded-full bg-white dark:bg-[#0D1510] border border-[#E5E9E6] dark:border-[#24362A] px-3 py-1 text-[11px] font-semibold text-[#5A635D] dark:text-[#A7B5AC]">
                          {publishedCount > 0
                            ? `${publishedCount} ${publishedCount === 1 ? "Work" : "Works"}`
                            : "Reels Coming Soon"}
                        </span>
                      </div>

                      <h3 className="font-heading font-bold text-xl text-[#1E2420] dark:text-[#F2F6F3] mt-6">
                        {discipline.title}
                      </h3>

                      <p className="text-sm text-[#5A635D] dark:text-[#A7B5AC] leading-relaxed mt-3">
                        {discipline.shortDescription}
                      </p>

                      {/* Visual Preview Strip */}
                      {publishedThumbs.length > 0 ? (
                        <div className="mt-5 grid grid-cols-3 gap-2">
                          {publishedThumbs.map((item) => (
                            <div
                              key={item.id}
                              className="relative h-16 overflow-hidden rounded-xl border border-[#E5E9E6] dark:border-[#24362A] bg-white dark:bg-[#0D1510]"
                            >
                              {item.thumbnailUrl && (
                                <Image
                                  src={item.thumbnailUrl}
                                  alt={item.title}
                                  fill
                                  sizes="120px"
                                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                />
                              )}
                              {item.videoUrl && (
                                <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420] shadow-xs">
                                    <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
                                  </span>
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-5 flex h-16 items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#CBD4CD] dark:border-[#2B4033] bg-white/70 dark:bg-[#0D1510]/60 px-4 text-xs font-medium text-[#5A635D] dark:text-[#A7B5AC]">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2C4C32] text-[#F5A623]">
                            <Play className="h-3 w-3 fill-current ml-0.5" />
                          </span>
                          <span>Video &amp; Motion Reel Showcase</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E6EAE7] dark:border-[#24362A] flex items-center justify-between text-sm font-semibold text-[#1E2420] dark:text-[#F2F6F3]">
                      <span className="group-hover:text-[#2C4C32] dark:group-hover:text-[#F5A623] transition-colors">
                        Explore Projects
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#5A635D] dark:text-[#A7B5AC] transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#F5A623]" />
                    </div>
                  </Link>
                </motion.div>
              </FadeUpReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
