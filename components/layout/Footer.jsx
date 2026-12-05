"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-12 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-muted">
        {/* Brand / Copyright */}
        <div className="flex items-center gap-3">
          <span className="text-primary font-semibold font-display tracking-tight">
            DEV // PORTFOLIO
          </span>
          <span>•</span>
          <span>© {currentYear} ALL RIGHTS RESERVED</span>
        </div>

        {/* Tech Stack Badge */}
        <div className="text-center md:text-left">
          <span>NEXT.JS // THREE.JS FIBER // GSAP // TAILWIND</span>
        </div>

        {/* Scroll To Top Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border text-secondary hover:text-accent hover:border-accent transition-colors focus-visible:outline-accent"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
