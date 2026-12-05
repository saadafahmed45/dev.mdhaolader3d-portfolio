"use client";

import { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import FloatingObject from "./FloatingObject";

function FallbackGraphic() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-64 h-64 rounded-full border border-border flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-accent/30 animate-spin-slow flex items-center justify-center">
          <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-surface via-surface-elevated to-accent/20 border border-border flex items-center justify-center">
            <span className="font-mono text-[10px] text-accent tracking-widest uppercase">
              3D // ACTIVE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroScene() {
  const [mounted, setMounted] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check for prefers-reduced-motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    // Check mobile viewport
    setIsMobile(window.innerWidth < 768);

    // Detect WebGL capability safely
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!mounted) {
    return <div className="w-full h-full min-h-[420px]" />;
  }

  if (!hasWebGL || reducedMotion) {
    return (
      <div className="w-full h-full min-h-[420px] flex items-center justify-center">
        <FallbackGraphic />
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[420px] relative select-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.8} />
        
        {/* Key Light */}
        <directionalLight position={[5, 8, 6]} intensity={2.4} />

        {/* Subtle Lime Accent Rim Light */}
        <pointLight
          position={[-3.5, -2.5, -1.5]}
          intensity={3.0}
          color="#C7FF41"
          distance={10}
        />

        {/* Soft Cool Fill Light */}
        <pointLight position={[-4, 3, 3]} intensity={1.2} color="#ffffff" />

        <Suspense fallback={null}>
          <FloatingObject isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
