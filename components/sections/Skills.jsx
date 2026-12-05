"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Skills() {
  const containerRef = useRef(null);
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);

  useGSAP(
    () => {
      gsap.from(".skill-group-container", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="skills"
      className="py-24 md:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-border"
    >
      <SectionHeading
        number="03"
        label="Technical Repertoire"
        title="SPECIALIZED SKILL ARSENAL."
        description="A deliberate stack of battle-tested technologies for high-performance frontend interfaces, robust backend services, and immersive 3D digital experiences."
      />

      {/* Grid of All Skill Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, idx) => (
          <div
            key={group.name}
            className="skill-group-container p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-accent/50 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Group Header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/80">
                <span className="font-mono text-xs text-accent font-semibold tracking-widest uppercase">
                  0{idx + 1} //
                </span>
                <span className="font-mono text-[10px] text-muted uppercase tracking-wider">
                  {group.skills.length} Capabilities
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold uppercase text-primary tracking-tight mb-2 group-hover:text-accent transition-colors">
                {group.name}
              </h3>

              <p className="text-secondary text-xs sm:text-sm leading-relaxed mb-6">
                {group.tagline}
              </p>
            </div>

            {/* Individual Skills Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs px-3 py-1.5 rounded-full bg-surface-elevated border border-border text-primary group-hover:border-border-light transition-all duration-200 hover:!border-accent hover:!text-accent hover:scale-105 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Highlight Card: Performance Standard */}
        <div className="skill-group-container p-6 sm:p-8 rounded-2xl bg-surface-elevated border border-accent/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border/80">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span className="font-mono text-xs text-accent uppercase tracking-wider">
                Engineering Standard
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold uppercase text-primary mb-3">
              ZERO BLOAT. 60 FPS.
            </h3>
            <p className="text-secondary text-xs sm:text-sm leading-relaxed">
              Every codebase is audited against Google Lighthouse, Core Web Vitals,
              semantic accessibility standards, and clean component architecture.
            </p>
          </div>

          <div className="pt-6 font-mono text-[11px] text-accent/80 uppercase tracking-widest">
            Awwwards-Inspired Craftsmanship
          </div>
        </div>
      </div>
    </section>
  );
}
