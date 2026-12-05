"use client";

import { useRef } from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experienceData } from "@/data/experience";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Experience() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray(".timeline-node");

      items.forEach((item) => {
        gsap.from(item, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="experience"
      className="py-24 md:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-border"
    >
      <SectionHeading
        number="04"
        label="Timeline & History"
        title="CAREER TRAJECTORY & EXPERIENCE."
        description="A transparent chronicle of professional developer roles, contract engagements, and real technical responsibility."
      />

      <div className="relative border-l border-border ml-2 sm:ml-4 pl-6 sm:pl-10 space-y-12 md:space-y-16">
        {experienceData.map((item, index) => (
          <div key={index} className="timeline-node relative group">
            {/* Timeline Node Dot */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-background border-2 border-accent transition-transform duration-300 group-hover:scale-125" />

            <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border group-hover:border-accent/40 transition-colors">
              {/* Header: Role & Period */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-primary">
                  {item.role}
                </h3>
                <div className="flex items-center gap-2 font-mono text-xs text-accent">
                  <Calendar size={13} />
                  <span>{item.period}</span>
                </div>
              </div>

              {/* Sub-header: Company & Location */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-secondary mb-4 pb-4 border-b border-border/80">
                <span className="flex items-center gap-1.5 text-primary font-medium">
                  <Briefcase size={14} className="text-accent" />
                  {item.company}
                </span>
                <span className="flex items-center gap-1.5 text-muted">
                  <MapPin size={14} />
                  {item.location}
                </span>
              </div>

              {/* Responsibilities Overview */}
              <p className="text-secondary text-sm sm:text-base leading-relaxed mb-6">
                {item.description}
              </p>

              {/* Verified Deliverables */}
              {item.deliverables && (
                <div className="space-y-2">
                  <span className="font-mono text-[11px] text-muted uppercase tracking-wider block mb-2">
                    Key Outcomes
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.deliverables.map((d, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-center gap-2 text-xs text-secondary"
                      >
                        <CheckCircle2 size={13} className="text-accent shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
