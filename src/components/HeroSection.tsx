"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, Sparkles, Video } from "lucide-react";
import { siteProfile } from "@/data/portfolioData";
import { HeroEnter } from "./MotionPrimitives";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative pt-8 pb-14 md:pt-12 md:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro Copy & CTAs */}
          <div className="lg:col-span-6">
            <HeroEnter delay={0.04}>
              <div className="relative inline-flex items-center px-3.5 py-1.5 border border-[#D4DCD6] dark:border-[#2B4033] bg-white dark:bg-[#152119] text-xs sm:text-sm font-medium text-[#1E2420] dark:text-[#F2F6F3]">
                {/* Corner UI selection anchors */}
                <span className="absolute -top-1 -left-1 h-2 w-2 bg-[#F5A623]" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-[#F5A623]" />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-[#F5A623]" />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-[#F5A623]" />
                <span>{siteProfile.greeting}</span>
              </div>
            </HeroEnter>

            <HeroEnter delay={0.1}>
              <h1 className="font-heading font-extrabold text-[2.35rem] sm:text-5xl lg:text-[3.35rem] leading-[1.12] tracking-tight text-[#1E2420] dark:text-[#F2F6F3] mt-6">
                I&apos;m{" "}
                <span className="text-[#F5A623] italic underline decoration-[#F5A623] decoration-[3px] underline-offset-[6px]">
                  {siteProfile.fullName},
                </span>{" "}
                Graphic, UI/UX Designer &amp; Video Editor.
              </h1>
            </HeroEnter>

            <HeroEnter delay={0.16}>
              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#5A635D] dark:text-[#A7B5AC] max-w-xl">
                {siteProfile.heroSubtitle}
              </p>
            </HeroEnter>

            <HeroEnter delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                >
                  <Link
                    href="/#work"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#2C4C32] pl-2 pr-6 py-2 text-sm font-semibold text-white shadow-md shadow-[#2C4C32]/15 dark:shadow-black/40 dark:ring-1 dark:ring-white/10 transition-colors hover:bg-[#223C27] dark:hover:bg-[#355C3C]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420] transition-transform duration-200 group-hover:scale-105">
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </span>
                    <span>View My Work</span>
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                >
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#D4DCD6] dark:border-[#2C4233] bg-white dark:bg-[#152119] px-6 py-3 text-sm font-semibold text-[#1E2420] dark:text-[#F2F6F3] transition-all hover:border-[#2C4C32] dark:hover:border-[#F5A623] hover:bg-[#F7F7F7] dark:hover:bg-[#1A2920]"
                  >
                    <span>Hire Me</span>
                    <ArrowRight className="h-4 w-4 text-[#5A635D] dark:text-[#A7B5AC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#2C4C32] dark:group-hover:text-[#F5A623]" />
                  </Link>
                </motion.div>
              </div>
            </HeroEnter>
          </div>

          {/* Right Column: Framed Portrait Card + Floating Badges */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <HeroEnter delay={0.14} className="w-full max-w-[380px] sm:max-w-[410px]">
              <div className="relative mx-auto">
                {/* Ambient dark-mode forest glow behind portrait card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[36px] bg-transparent dark:bg-[#2C4C32]/25 blur-2xl"
                />

                {/* Rotating Circular HIRE ME Badge (Top Right) */}
                <Link
                  href="/#contact"
                  aria-label="Hire Ebenezer Ato Arthur"
                  className="group absolute -top-5 -right-3 sm:-right-6 z-20 flex h-[86px] w-[86px] sm:h-[94px] sm:w-[94px] items-center justify-center rounded-full bg-[#2C4C32] text-white ring-4 ring-white dark:ring-[#0D1510] shadow-xl transition-transform duration-200 hover:scale-105"
                >
                  <motion.svg
                    viewBox="0 0 100 100"
                    className="h-full w-full p-1"
                    animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            repeat: Infinity,
                            ease: "linear",
                            duration: 16,
                          }
                    }
                  >
                    <defs>
                      <path
                        id="hireMeBadgeCircle"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text className="fill-white text-[10.5px] font-bold uppercase tracking-[0.22em]">
                      <textPath href="#hireMeBadgeCircle" startOffset="0%">
                        HIRE ME • HIRE ME •
                      </textPath>
                    </text>
                  </motion.svg>
                  <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420] shadow-xs transition-transform duration-200 group-hover:rotate-12">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </Link>

                {/* Main Rounded-Rectangle Portrait Card */}
                <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#F5F5F3] to-[#EAECE8] border border-[#E3E7E3] dark:border-[#2C4C32] dark:ring-1 dark:ring-[#F5A623]/25 shadow-xl shadow-[#2C4C32]/8 dark:shadow-black/50 aspect-[4/4.6]">
                  <Image
                    src={siteProfile.portraitSrc}
                    alt={siteProfile.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 90vw, 410px"
                    className="object-cover object-top"
                  />
                  {/* Subtle studio framing gradient at bottom edge */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2C4C32]/10 to-transparent" />
                </div>

                {/* Top-Left Floating Discipline Tag */}
                <div className="absolute top-6 -left-3 sm:-left-7 z-20 inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1E2420] shadow-lg border-2 border-white dark:border-[#0D1510]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{siteProfile.heroBadges.topLeft}</span>
                </div>

                {/* Bottom-Right Floating Discipline Tag */}
                <div className="absolute bottom-6 -right-2 sm:-right-6 z-20 inline-flex items-center gap-2 rounded-full bg-[#2C4C32] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg border-2 border-white dark:border-[#0D1510]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420]">
                    <Video className="h-3 w-3" />
                  </span>
                  <span>{siteProfile.heroBadges.bottomRight}</span>
                </div>
              </div>
            </HeroEnter>
          </div>
        </div>
      </div>
    </section>
  );
}
