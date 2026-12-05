"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/data/siteConfig";

// Dynamically import 3D HeroScene to avoid any SSR canvas execution
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[420px] flex items-center justify-center">
      <div className="w-32 h-32 rounded-full border border-border border-t-accent animate-spin" />
    </div>
  ),
});

export default function Hero() {
  const containerRef = useRef(null);
  const headlineLine1Ref = useRef(null);
  const headlineLine2Ref = useRef(null);
  const badgeRef = useRef(null);
  const subtextRef = useRef(null);
  const buttonsRef = useRef(null);
  const metadataRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const sceneRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1.1 },
      });

      // Staggered cinematic entrance
      tl.from(badgeRef.current, {
        opacity: 0,
        y: -15,
        duration: 0.8,
      })
        .from(
          [headlineLine1Ref.current, headlineLine2Ref.current],
          {
            opacity: 0,
            y: 60,
            skewY: 3,
            stagger: 0.15,
          },
          "-=0.5"
        )
        .from(
          subtextRef.current,
          {
            opacity: 0,
            y: 25,
            duration: 0.9,
          },
          "-=0.7"
        )
        .from(
          buttonsRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.7"
        )
        .from(
          metadataRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.6"
        )
        .from(
          sceneRef.current,
          {
            opacity: 0,
            scale: 0.88,
            duration: 1.4,
            ease: "power2.out",
          },
          "-=1.2"
        )
        .from(
          scrollIndicatorRef.current,
          {
            opacity: 0,
            y: -10,
            duration: 0.6,
          },
          "-=0.4"
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background subtle radial glow */}
      <div className="absolute top-1/4 right-0 -z-10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Grid: Left Typography & Content, Right 3D Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center flex-1 my-auto">
        {/* Left Column: Editorial Headline & Copy */}
        <div className="lg:col-span-7 z-10">
          {/* Availability Status Badge */}
          <div ref={badgeRef} className="inline-flex items-center gap-2 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-secondary font-medium">
              {siteConfig.status}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[84px] font-extrabold uppercase tracking-tight text-primary leading-[0.98] mb-8">
            <span ref={headlineLine1Ref} className="block overflow-hidden">
              {siteConfig.headline.line1}
            </span>
            <span
              ref={headlineLine2Ref}
              className="block overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-secondary"
            >
              {siteConfig.headline.line2}
            </span>
          </h1>

          {/* Supporting Text */}
          <p
            ref={subtextRef}
            className="text-secondary text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mb-10"
          >
            {siteConfig.heroSubtext}
          </p>

          {/* CTA Buttons */}
          <div
            ref={buttonsRef}
            className="flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-accent text-background hover:bg-accent-hover transition-all duration-300 shadow-sm active:scale-95 group focus-visible:outline-accent"
            >
              <span>Explore My Work</span>
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider bg-surface border border-border text-primary hover:border-accent hover:text-accent transition-all duration-300 active:scale-95 group focus-visible:outline-accent"
            >
              <span>Let's Talk</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive 3D Canvas */}
        <div
          ref={sceneRef}
          className="lg:col-span-5 relative w-full h-[360px] sm:h-[440px] md:h-[500px] lg:h-[540px] flex items-center justify-center"
        >
          <div className="absolute inset-0 z-0">
            <HeroScene />
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar: Role, Location & Scroll Indicator */}
      <div
        ref={metadataRef}
        className="pt-10 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-xs font-mono"
      >
        <div>
          <span className="text-muted block uppercase tracking-wider text-[10px] mb-1">
            Specialization
          </span>
          <span className="text-secondary font-medium">Full-Stack & Shopify</span>
        </div>

        <div>
          <span className="text-muted block uppercase tracking-wider text-[10px] mb-1">
            Based In
          </span>
          <span className="text-secondary font-medium">{siteConfig.location}</span>
        </div>

        <div>
          <span className="text-muted block uppercase tracking-wider text-[10px] mb-1">
            Focus
          </span>
          <span className="text-secondary font-medium">Awwwards-Level 3D Web</span>
        </div>

        <div className="flex md:justify-end items-center">
          <a
            ref={scrollIndicatorRef}
            href="#projects"
            className="inline-flex items-center gap-2 text-secondary hover:text-accent transition-colors uppercase tracking-widest text-[11px] group focus-visible:outline-accent"
          >
            <span>Scroll Down</span>
            <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1 group-hover:border-accent transition-colors">
              <div className="w-1 h-1.5 rounded-full bg-accent animate-bounce" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
