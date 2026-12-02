"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteProfile } from "@/data/portfolioData";

export function MarqueeBanner() {
  const prefersReducedMotion = useReducedMotion();
  const items = siteProfile.marqueeItems;

  return (
    <div
      aria-label="Core creative services"
      className="relative w-full overflow-hidden py-6 sm:py-8 select-none"
    >
      {/* Forest-green angled backing ribbon */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[-6%] top-1/2 -translate-y-1/2 h-12 sm:h-14 bg-[#2C4C32] dark:bg-[#19301D] rotate-[1.4deg]"
      />

      {/* Amber-gold foreground angled marquee ribbon */}
      <div className="relative -mx-[5%] bg-[#F5A623] py-3 sm:py-3.5 -rotate-[1.35deg] shadow-md border-y border-[#1E2420]/10">
        {prefersReducedMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-sm sm:text-base font-heading font-bold text-[#1E2420]">
            {items.map((item) => (
              <span key={item} className="inline-flex items-center gap-4">
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#1E2420]/70">
                  •
                </span>
              </span>
            ))}
          </div>
        ) : (
          <div className="flex overflow-hidden">
            <motion.div
              className="flex shrink-0 items-center"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 28,
              }}
            >
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-center"
                >
                  {items.map((item) => (
                    <span
                      key={`${dupIndex}-${item}`}
                      className="inline-flex items-center font-heading font-bold text-sm sm:text-base tracking-tight text-[#1E2420]"
                    >
                      <span className="px-4 sm:px-6 whitespace-nowrap">{item}</span>
                      <span
                        aria-hidden="true"
                        className="text-[#1E2420]/75 text-base leading-none"
                      >
                        •
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
