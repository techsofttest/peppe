"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

const IMAGES = [
  "/project-stages/stage_consultation.png",
  "/project-stages/stage_designing.png",
  "/project-stages/stage_production.png",
  "/project-stages/stage_execution.png",
  "/custom-interior/custom_kitchen.png",
  "/custom-interior/custom_chair.png",
  "/custom-interior/custom_exterior.png",
  "/custom-interior/custom_office.png",
  "/hero-section/hero_interior.png",
];

export default function LoadingScreen() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  // Loading animation duration in ms
  const TOTAL_DURATION = 1000;

  // Progress percentage counter + Fast image switching loop
  useEffect(() => {
    // Fast image switching interval (every 120ms)
    const imgInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
    }, 120);

    // Calculate progress step increments
    const start = performance.now();
    let animFrame: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(Math.round((elapsed / TOTAL_DURATION) * 100), 100);

      setProgress(pct);

      if (elapsed < TOTAL_DURATION) {
        animFrame = requestAnimationFrame(tick);
      } else {
        setIsLoaded(true);
        const unmountTimeout = setTimeout(() => {
          setShouldRender(false);
        }, 800);
        return () => clearTimeout(unmountTimeout);
      }
    };

    animFrame = requestAnimationFrame(tick);

    return () => {
      clearInterval(imgInterval);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-white flex flex-col justify-between items-center transition-all duration-700 ease-in-out ${isLoaded ? "opacity-0 pointer-events-none scale-102" : "opacity-100"
        }`}
    >
      {/* Top spacing */}
      <div />

      {/* Middle Section: Logo Split + Fast Image Changer */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 lg:gap-24 w-full px-8">
        {/* Left brand name segment */}
        <span className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 select-none text-center md:text-right w-full max-w-[360px] uppercase">
          Peppe
        </span>

        {/* Center Image Container with contrast-based percentage */}
        <div className="relative w-36 h-36 md:w-44 md:h-44 overflow-hidden border border-zinc-100 bg-zinc-50 shadow-sm flex-shrink-0 flex items-center justify-center">
          <Image
            src={IMAGES[currentImageIndex]}
            alt="Loading preview"
            fill
            sizes="(max-width: 768px) 144px, 176px"
            className="object-cover"
            priority
          />

          {/* Contrast-based percentage text overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <span className="text-4xl md:text-5xl font-mono font-black text-white mix-blend-difference select-none">
              {progress}%
            </span>
          </div>
        </div>

        {/* Right brand name segment */}
        <span className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 select-none text-center md:text-left w-full max-w-[360px] uppercase">
          The Carpenter
        </span>
      </div>

      {/* Bottom Content: Tagline + Color Switching Loading Text */}
      <div className="flex flex-col items-center gap-8 mb-16 px-6 max-w-2xl text-center">
        <p className="text-[10px] md:text-sm tracking-[0.3em] font-medium text-zinc-900 uppercase leading-relaxed max-w-md">
          A TECHNOLOGY-FIRST DESIGN & BUILD STUDIO REDEFINING SPEED, PRECISION, AND EXECUTION.
        </p>

        {/* Color switching loading text indicator */}
        <div className="relative h-6 flex items-center justify-center overflow-hidden">
          <span className="text-[9px] tracking-[0.4em] font-bold uppercase animate-colorShift">
            LOADING EXPERIENCE
          </span>
        </div>
      </div>

      <style>{`
        @keyframes colorShift {
          0%, 100% { color: #000000; }
          25%      { color: #004AAD; }
          50%      { color: #71717a; }
          75%      { color: #004AAD; }
        }
        .animate-colorShift {
          animation: colorShift 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
