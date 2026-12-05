"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectDetailModal from "@/components/ui/ProjectDetailModal";
import { projects } from "@/data/projects";

// Register ScrollTrigger safely
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Projects() {
  const containerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useGSAP(
    () => {
      const projectItems = gsap.utils.toArray(".project-editorial-row");

      projectItems.forEach((row) => {
        const imageWrapper = row.querySelector(".project-image-wrapper");
        const imageElement = row.querySelector(".project-image");
        const contentElements = row.querySelectorAll(".project-anim-item");

        // ScrollTrigger clip and parallax reveal
        gsap.fromTo(
          imageWrapper,
          { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.7 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              end: "top 35%",
              scrub: 1,
            },
          }
        );

        // Subtle image scale parallax
        gsap.fromTo(
          imageElement,
          { scale: 1.12 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        // Content reveal
        gsap.from(contentElements, {
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 75%",
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="projects"
      className="py-24 md:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-border"
    >
      {/* Section Header */}
      <SectionHeading
        number="01"
        label="Selected Works"
        title="ARCHITECTED SOLUTIONS & STOREFRONTS."
        description="A curated selection of high-performance web applications, bespoke Shopify themes, and full-stack platforms engineered for scale and speed."
      />

      {/* Editorial Projects List */}
      <div className="space-y-24 md:space-y-36">
        {projects.map((project, index) => {
          const isEven = index % 2 === 1;

          return (
            <article
              key={project.id}
              className={`project-editorial-row grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                isEven ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Media Column (7 Cols) */}
              <div
                className={`lg:col-span-7 ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div
                  onClick={() => setSelectedProject(project)}
                  data-cursor="view"
                  className="project-image-wrapper group relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface border border-border cursor-pointer transition-colors duration-500 hover:border-accent/60"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle} by Saad Ahmed`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="project-image object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Gradient Overlay for Editorial Depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                  {/* Top Right Project Number Tag */}
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border text-xs font-mono text-secondary">
                    0{index + 1} // {project.year}
                  </div>

                  {/* Hover Quick Action Badge */}
                  <div className="absolute bottom-4 right-4 z-10 hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-background font-mono text-xs font-bold uppercase tracking-wider opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>Inspect Project</span>
                    <Plus size={14} />
                  </div>
                </div>
              </div>

              {/* Information Column (5 Cols) */}
              <div
                className={`lg:col-span-5 flex flex-col justify-center ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {/* Category & Status */}
                <div className="project-anim-item flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="project-anim-item font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-primary leading-tight mb-4">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="project-anim-item text-secondary text-base leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Technology Stack Tags */}
                <div className="project-anim-item flex flex-wrap gap-2 mb-8">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1 rounded-full bg-surface border border-border text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="project-anim-item flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-surface border border-border text-primary hover:border-accent hover:text-accent transition-all duration-300 active:scale-95 group focus-visible:outline-accent"
                  >
                    <span>View Details</span>
                    <Plus
                      size={14}
                      className="transition-transform duration-300 group-hover:rotate-90"
                    />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-accent text-background hover:bg-accent-hover transition-all duration-300 active:scale-95 focus-visible:outline-accent"
                    >
                      <span>Live Site</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-muted uppercase tracking-wider">
                      [Production URL Configurable]
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Selected Project Full Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
