"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const textRef = useRef(null);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Check if device has fine pointer (mouse) and is not touch-only
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) {
      setIsTouchDevice(true);
      return;
    }

    setIsTouchDevice(false);
    document.body.classList.add("custom-cursor-active");

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    // Use gsap.quickTo for instant 60fps hardware accelerated translation
    const xDot = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
    const yDot = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });
    const xFollower = gsap.quickTo(follower, "x", {
      duration: 0.35,
      ease: "power2.out",
    });
    const yFollower = gsap.quickTo(follower, "y", {
      duration: 0.35,
      ease: "power2.out",
    });

    const handleMouseMove = (e) => {
      setIsVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xFollower(e.clientX);
      yFollower(e.clientY);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Dynamic hover detection for interactive elements and project images
    const handleMouseOver = (e) => {
      const target = e.target.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor]"
      );

      if (target) {
        setIsHovered(true);
        const customText = target.getAttribute("data-cursor-text");
        if (customText) {
          setCursorText(customText);
        } else if (target.getAttribute("data-cursor") === "view") {
          setCursorText("VIEW");
        } else {
          setCursorText("");
        }
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {/* Outer Follower Ring */}
      <div
        ref={followerRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-300 ${
          cursorText
            ? "w-20 h-20 bg-accent text-background font-mono text-xs font-bold tracking-wider shadow-lg"
            : isHovered
            ? "w-12 h-12 border-2 border-accent bg-accent/10"
            : "w-8 h-8 border border-accent/40 bg-transparent"
        }`}
      >
        {cursorText && (
          <span ref={textRef} className="select-none animate-in fade-in">
            {cursorText}
          </span>
        )}
      </div>

      {/* Center Precision Dot */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent transition-transform duration-200 ${
          cursorText ? "scale-0" : isHovered ? "scale-150" : "scale-100"
        }`}
      />
    </div>
  );
}
