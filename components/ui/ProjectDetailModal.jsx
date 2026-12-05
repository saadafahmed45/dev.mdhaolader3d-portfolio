"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, CheckCircle, Code, Layers } from "lucide-react";

export default function ProjectDetailModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-background/90 backdrop-blur-xl animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface border border-border rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-surface-elevated border border-border text-secondary hover:text-accent hover:border-accent transition-colors focus-visible:outline-accent"
          aria-label="Close project modal"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-accent uppercase tracking-wider">
            <span>{project.category}</span>
            <span>•</span>
            <span className="text-secondary">{project.year}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-primary">
            {project.title}
          </h3>
          <p className="text-secondary text-sm sm:text-base mt-1">
            {project.subtitle}
          </p>
        </div>

        {/* Large Media Preview */}
        <div className="relative w-full h-[260px] sm:h-[380px] rounded-xl overflow-hidden mb-8 border border-border">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-cover object-top"
          />
        </div>

        {/* Project Description */}
        <div className="mb-8">
          <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-3 flex items-center gap-2">
            <Layers size={14} className="text-accent" />
            <span>Overview & Architecture</span>
          </h4>
          <p className="text-secondary text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Key Architectural Highlights */}
        {project.highlights && (
          <div className="mb-8">
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-4 flex items-center gap-2">
              <CheckCircle size={14} className="text-accent" />
              <span>Key Technical Highlights</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-elevated/60 border border-border/80 text-xs text-secondary leading-relaxed"
                >
                  <span className="text-accent font-mono text-xs">0{idx + 1}.</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="mb-8">
          <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-3 flex items-center gap-2">
            <Code size={14} className="text-accent" />
            <span>Technologies Employed</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-3 py-1.5 rounded-full bg-surface-elevated border border-border text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Link Footer */}
        <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs text-muted">
            {project.liveUrl ? (
              <span className="text-accent">Live Deployment Available</span>
            ) : (
              <span>URL Configurable in `data/projects.js`</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-accent text-background hover:bg-accent-hover transition-colors"
              >
                <span>View Live Site</span>
                <ExternalLink size={14} />
              </a>
            ) : (
              <button
                disabled
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-mono text-xs text-muted border border-border cursor-not-allowed bg-surface-elevated"
              >
                <span>Production Link Pending</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
