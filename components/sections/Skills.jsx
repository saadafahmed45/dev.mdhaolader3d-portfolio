"use client";

import { useRef } from "react";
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
  const skills = skillGroups.flatMap((group) =>
    group.skills.map((skill) => ({ name: skill, group: group.name }))
  );
  const firstRow = [...skills, ...skills];
  const secondRow = [...skills.slice().reverse(), ...skills.slice().reverse()];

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

      <div className="skill-group-container space-y-6">
        <div className="relative overflow-hidden py-2">
          <div className="skills-fade-left" />
          <div className="skills-fade-right" />
          <div className="flex w-max gap-4 skills-marquee-left">
            {firstRow.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="min-w-[150px] rounded-2xl border border-border bg-surface px-5 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 font-display text-lg font-bold text-accent">
                  {skill.name.slice(0, 2).toUpperCase()}
                </div>
                <p className="text-sm font-semibold text-primary">{skill.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {skill.group}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden py-2">
          <div className="skills-fade-left" />
          <div className="skills-fade-right" />
          <div className="flex w-max gap-4 skills-marquee-right">
            {secondRow.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="min-w-[150px] rounded-2xl border border-border bg-surface px-5 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 font-display text-lg font-bold text-accent">
                  {skill.name.slice(0, 2).toUpperCase()}
                </div>
                <p className="text-sm font-semibold text-primary">{skill.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {skill.group}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
