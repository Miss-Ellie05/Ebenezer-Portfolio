import Link from "next/link";
import { siteProfile } from "@/data/portfolioData";

export function Footer() {
  return (
    <footer className="bg-[#2C4C32] dark:bg-[#142718] text-white py-7 border-t border-white/10 dark:border-[#243B29] mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading font-bold text-base text-white hover:text-[#F5A623] transition-colors"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5A623] text-[#1E2420] font-extrabold text-xs">
            E
          </span>
          <span>{siteProfile.fullName}.</span>
        </Link>

        {/* Nav Links */}
        <nav aria-label="Footer Navigation" className="flex items-center gap-6">
          <Link
            href="/"
            className="text-white/85 hover:text-[#F5A623] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/#work"
            className="text-white/85 hover:text-[#F5A623] transition-colors"
          >
            Work
          </Link>
          <Link
            href="/#about"
            className="text-white/85 hover:text-[#F5A623] transition-colors"
          >
            About
          </Link>
          <Link
            href="/#contact"
            className="text-white/85 hover:text-[#F5A623] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Copyright */}
        <p className="text-xs text-white/75 text-center sm:text-right">
          &copy; {siteProfile.copyrightYear} {siteProfile.fullName}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
