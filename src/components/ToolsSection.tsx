"use client";

import { motion, useReducedMotion } from "framer-motion";
import { toolsStack, ToolItem } from "@/data/portfolioData";
import { FadeUpReveal } from "./MotionPrimitives";

function ToolBadge({ id }: { id: ToolItem["id"] }) {
  switch (id) {
    case "figma":
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white dark:bg-[#1E2E24] border border-[#E5E9E6] dark:border-[#2B4033] shadow-xs">
          <svg
            viewBox="0 0 38 57"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path
              fill="#1ABCFE"
              d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z"
            />
            <path
              fill="#0ACF83"
              d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z"
            />
            <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" />
            <path
              fill="#F24E1E"
              d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
            />
            <path
              fill="#A259FF"
              d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
            />
          </svg>
        </div>
      );
    case "photoshop":
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#001E36] text-[#31A8FF] font-heading font-bold text-lg shadow-xs border border-[#31A8FF]/20">
          Ps
        </div>
      );
    case "premiere":
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00005B] text-[#9999FF] font-heading font-bold text-lg shadow-xs border border-[#9999FF]/20">
          Pr
        </div>
      );
    case "capcut":
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#141414] text-white shadow-xs">
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 7l10 5-10 5" />
            <path d="M19 7L9 12l10 5" />
          </svg>
        </div>
      );
  }
}

export function ToolsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-22 bg-white dark:bg-[#0D1510]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeUpReveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
              <span className="h-[2px] w-4 bg-[#F5A623]" />
              <span>Daily Stack</span>
              <span className="h-[2px] w-4 bg-[#F5A623]" />
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1E2420] dark:text-[#F2F6F3] tracking-tight mt-2">
              Exploring the Tools Behind My Designs
            </h2>
          </div>
        </FadeUpReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-10 md:mt-12">
          {toolsStack.map((tool, index) => (
            <FadeUpReveal key={tool.id} delay={index * 0.07}>
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center rounded-2xl bg-[#F7F7F7] dark:bg-[#152119] p-6 sm:p-7 border border-[#ECEEED] dark:border-[#24362A] transition-all duration-300 hover:bg-white dark:hover:bg-[#1A2920] hover:border-[#2C4C32]/20 dark:hover:border-[#F5A623]/35 hover:shadow-lg hover:shadow-[#2C4C32]/5 dark:hover:shadow-black/40"
              >
                <ToolBadge id={tool.id} />
                <h3 className="font-heading font-bold text-base sm:text-lg text-[#1E2420] dark:text-[#F2F6F3] mt-4">
                  {tool.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A635D] dark:text-[#A7B5AC] mt-1">
                  {tool.role}
                </p>
              </motion.div>
            </FadeUpReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
