"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteProfile } from "@/data/portfolioData";
import { FadeUpReveal } from "./MotionPrimitives";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative bg-[#2C4C32] dark:bg-[#142718] dark:border-y dark:border-[#243B29] text-white py-18 md:py-24 overflow-hidden scroll-mt-20"
    >
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#F5A623]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Gold-Ringed Circular Portrait + Overlapping Tags */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <FadeUpReveal className="flex flex-col items-center">
              <div className="relative h-64 w-64 sm:h-76 sm:w-76 rounded-full p-1.5 bg-[#F5A623] shadow-2xl shadow-black/25">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#F4F5F2] border-4 border-[#2C4C32] dark:border-[#142718]">
                  <Image
                    src={siteProfile.portraitSrc}
                    alt={siteProfile.portraitAlt}
                    fill
                    sizes="(max-width: 640px) 256px, 304px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating Skill Pills Overlapping Bottom Edge */}
              <div className="-mt-7 relative z-10 flex flex-wrap justify-center gap-2 max-w-[300px] sm:max-w-[340px]">
                {siteProfile.aboutTags.map((tag, index) => {
                  const isAmber = index % 2 === 0;
                  return (
                    <span
                      key={tag}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-md transition-transform duration-200 hover:-translate-y-0.5 ${
                        isAmber
                          ? "bg-[#F5A623] text-[#1E2420]"
                          : "bg-white text-[#1E2420]"
                      }`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </FadeUpReveal>
          </div>

          {/* Right Column: Story, Metrics, CTA & Signature */}
          <div className="lg:col-span-7">
            <FadeUpReveal delay={0.08}>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                <span className="h-[2px] w-5 bg-[#F5A623]" />
                <span>{siteProfile.aboutEyebrow}</span>
              </p>

              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-tight mt-2">
                Who is{" "}
                <span className="text-[#F5A623]">{siteProfile.fullName}?</span>
              </h2>

              <div className="mt-5 space-y-4 text-base sm:text-[17px] leading-relaxed text-[#DCE6DF]">
                {siteProfile.aboutBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Metrics */}
              <div className="mt-8 pt-7 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8">
                {siteProfile.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-heading font-extrabold text-3xl sm:text-4xl text-[#F5A623] tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#DCE6DF]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA & Cursive Signature */}
              <div className="mt-9 flex flex-wrap items-center justify-between gap-6">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                >
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5A623] px-6 py-3 text-sm font-bold text-[#1E2420] shadow-lg shadow-black/15 transition-colors hover:bg-[#f7b546]"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                <span
                  aria-label="Signature: Ebenezer Ato Arthur"
                  className="font-script text-3xl sm:text-4xl font-bold text-[#F5A623] -rotate-2 select-none"
                >
                  {siteProfile.fullName}
                </span>
              </div>
            </FadeUpReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
