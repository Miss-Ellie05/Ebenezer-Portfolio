"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { disciplines, siteProfile } from "@/data/portfolioData";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workDropdownOpen, setWorkDropdownOpen] = useState(false);

  const isWorkRoute = pathname.startsWith("/work");
  const isHomeRoute = pathname === "/";

  const navLinks = [
    { label: "Home", href: "/", active: isHomeRoute },
    { label: "Work", href: "/#work", active: isWorkRoute, hasDropdown: true },
    { label: "About", href: "/#about", active: false },
    { label: "Contact", href: "/#contact", active: false },
  ];

  return (
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6 pt-1">
      <div className="max-w-6xl mx-auto">
        <nav
          aria-label="Primary Navigation"
          className="relative flex items-center justify-between rounded-full bg-[#2C4C32] dark:bg-[#19301D]/95 dark:backdrop-blur-md px-3.5 py-2.5 sm:px-5 sm:py-2.5 text-white shadow-lg shadow-[#2C4C32]/15 dark:shadow-black/40 border border-white/10 dark:border-[#2E4C34]"
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded-full pr-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420] font-heading font-extrabold text-sm shadow-xs transition-transform duration-200 group-hover:scale-105">
              E
            </span>
            <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-white">
              {siteProfile.brandShort}
            </span>
          </Link>

          {/* Desktop Center Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setWorkDropdownOpen(true)}
                  onMouseLeave={() => setWorkDropdownOpen(false)}
                >
                  <Link
                    href={link.href}
                    onFocus={() => setWorkDropdownOpen(true)}
                    className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      link.active
                        ? "text-[#F5A623] font-semibold"
                        : "text-white/90 hover:text-[#F5A623]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        workDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {workDropdownOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.98 }
                        }
                        transition={{ duration: 0.16 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 z-50"
                      >
                        <div className="rounded-2xl bg-white dark:bg-[#152119] p-2 shadow-xl border border-[#E5EAE6] dark:border-[#24362A] text-[#1E2420] dark:text-[#F2F6F3]">
                          {disciplines.map((item) => {
                            const activeItem = pathname === item.href;
                            return (
                              <Link
                                key={item.slug}
                                href={item.href}
                                onClick={() => setWorkDropdownOpen(false)}
                                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                                  activeItem
                                    ? "bg-[#2C4C32] text-white font-semibold"
                                    : "hover:bg-[#F7F7F7] dark:hover:bg-[#1E2E24] text-[#1E2420] dark:text-[#F2F6F3]"
                                }`}
                              >
                                <span>{item.title}</span>
                                <ArrowRight
                                  className={`h-3.5 w-3.5 ${
                                    activeItem
                                      ? "text-[#F5A623]"
                                      : "text-[#5A635D] dark:text-[#A7B5AC]"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    link.active
                      ? "text-[#F5A623] font-semibold"
                      : "text-white/90 hover:text-[#F5A623]"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop Right Theme Toggle + CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Link
              href="/#contact"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-white dark:bg-[#F5A623] px-5 py-2 text-sm font-semibold text-[#1E2420] shadow-xs transition-all duration-200 hover:bg-[#F5A623] dark:hover:bg-[#f7b546] hover:text-[#1E2420] hover:-translate-y-0.5"
            >
              Contact Me
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -10, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10, scale: 0.98 }
              }
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mt-2.5 rounded-3xl bg-[#2C4C32] dark:bg-[#19301D] p-5 text-white shadow-2xl border border-white/10 dark:border-[#2E4C34]"
            >
              <div className="flex flex-col space-y-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                    isHomeRoute
                      ? "bg-white/10 text-[#F5A623] font-semibold"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Home
                </Link>

                <div className="pt-1 pb-1">
                  <Link
                    href="/#work"
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                      isWorkRoute
                        ? "bg-white/10 text-[#F5A623] font-semibold"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    Work &amp; Disciplines
                  </Link>
                  <div className="mt-1 ml-3 pl-3 border-l border-white/15 space-y-1">
                    {disciplines.map((item) => (
                      <Link
                        key={item.slug}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                          pathname === item.href
                            ? "text-[#F5A623] font-semibold bg-white/5"
                            : "text-white/80 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/#about"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-base font-medium text-white hover:bg-white/10 transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-base font-medium text-white hover:bg-white/10 transition-colors"
                >
                  Contact
                </Link>

                <div className="pt-3">
                  <Link
                    href="/#contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-5 py-3 text-sm font-bold text-[#1E2420] shadow-md transition-colors hover:bg-[#f7b546]"
                  >
                    <span>Contact Me</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
