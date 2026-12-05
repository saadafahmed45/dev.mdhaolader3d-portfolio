"use client";

import { useRef } from "react";
import { ArrowDownRight, Download, Terminal, Cpu, Zap, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/siteConfig";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const containerRef = useRef(null);
  const { about } = siteConfig;

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".about-anim-card");

      gsap.from(cards, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });
    },
    { scope: containerRef }
  );

  const philosophyIcons = [Terminal, Zap, ShieldCheck];

  return (
    <section
      ref={containerRef}
      id="about"
      className="py-24 md:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-border"
    >
      <SectionHeading
        number="02"
        label="Philosophy & Background"
        title="DEVELOPER BY CRAFT. PROBLEM SOLVER BY NATURE."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Authentic Statement & Metrics */}
        <div className="lg:col-span-7 space-y-8">
          <p className="text-xl sm:text-2xl text-primary font-medium leading-relaxed">
            {about.description}
          </p>

          <p className="text-secondary text-base sm:text-lg leading-relaxed">
            I specialize at the intersection of robust backend data pipelines,
            responsive user interfaces, and three-dimensional creative web design.
            Every interface I construct is measured by real metrics: latency,
            accessibility, visual distinction, and clean maintainability.
          </p>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-border">
            {about.experienceSummary.map((item, idx) => (
              <div key={idx} className="about-anim-card p-4 rounded-xl bg-surface border border-border">
                <span className="font-display text-2xl sm:text-3xl font-bold text-accent block">
                  {item.number}
                </span>
                <span className="font-mono text-xs text-secondary tracking-wider block mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Conditional CV Download */}
          {about.cvUrl && (
            <div className="pt-4">
              <a
                href={about.cvUrl}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-accent text-background hover:bg-accent-hover transition-all"
              >
                <span>Download Verified CV</span>
                <Download size={14} />
              </a>
            </div>
          )}
        </div>

        {/* Right Column: Development Philosophy Cards & Subtle Animation */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              Core Principles
            </span>
            <ArrowDownRight size={16} className="text-accent" />
          </div>

          {about.philosophy.map((item, index) => {
            const Icon = philosophyIcons[index] || Cpu;
            return (
              <div
                key={item.title}
                className="about-anim-card p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 transition-colors group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-surface-elevated text-accent group-hover:scale-110 transition-transform">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-primary uppercase">
                    {item.title}
                  </h3>
                </div>
                <p className="text-secondary text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
