"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HowWeWorkBanner from "./HowWeWorkBanner";
import HowWeWorkStageCard from "./HowWeWorkStageCard";

interface StageData {
  num: string;
  title: string;
  desc: string;
  img: string;
}

interface HowWeWorkSliderProps {
  stages: StageData[];
}

export default function HowWeWorkSlider({ stages }: HowWeWorkSliderProps) {
  const scrollSpaceRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0); // Index 0 = Banner, 1-10 = Stages
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Resize listener to toggle mobile vertical rendering
  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // GSAP animation triggers only on desktop views
  useEffect(() => {
    if (isMobile || !mounted) {
      // Clear height override if screen is resized back to mobile width
      if (scrollSpaceRef.current) {
        scrollSpaceRef.current.style.height = "auto";
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const scrollSpace = scrollSpaceRef.current;
    const slider = sliderRef.current;
    if (!scrollSpace || !slider) return;

    // Direct scroll-locked horizontal slide timeline
    const getTravel = () =>
      slider.scrollWidth - document.documentElement.clientWidth;

    const getDwellEnd = () => window.innerHeight * 0.8; // Dwell for 80% of viewport height at the end

    const setHeight = () => {
      // scrollable height includes horizontal travel and end dwell space
      scrollSpace.style.height = `${window.innerHeight + getTravel() + getDwellEnd()}px`;
    };

    setHeight();

    const ctx = gsap.context(() => {
      const slides = slider.querySelectorAll(".horizontal-slide");

      gsap.to(slider, {
        x: () => -getTravel(),
        ease: "none",
        scrollTrigger: {
          trigger: scrollSpace,
          start: "top top",
          end: () => `+=${getTravel()}`,
          scrub: 1,
          invalidateOnRefresh: true,
          onRefresh: setHeight,
          onUpdate: (self) => {
            const progress = self.progress;
            const activeIndex = Math.min(
              Math.floor(progress * slides.length),
              slides.length - 1
            );
            setActiveSlideIndex(activeIndex);
          },
        },
      });
    });

    return () => ctx.revert();
  }, [isMobile, mounted]);

  if (!mounted) {
    return null; // Avoid server-client hydration mismatch (called after all hooks)
  }

  const totalSlidesCount = stages.length + 1; // 1 Banner + 10 Stages

  return (
    <div
      ref={scrollSpaceRef}
      className="relative w-full bg-white select-none"
      style={{ height: isMobile ? "auto" : undefined }}
    >
      {/* Viewport frame (sticky top on desktop, relative flow on mobile) */}
      <div
        className={
          isMobile
            ? "relative h-auto w-full bg-white flex flex-col pt-24 pb-12 gap-8"
            : "sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between bg-white"
        }
      >

        {/* Header indicator - visible on desktop, hidden on mobile */}
        <div
          className={
            isMobile
              ? "hidden"
              : "absolute top-8 left-0 right-0 z-20 flex justify-between items-center px-8 md:px-16 w-full max-w-7xl mx-auto"
          }
        >
          {/* <div>
            <span className={`text-[10px] tracking-[0.4em] uppercase block mb-1 ${activeSlideIndex === 0 ? "text-white" : "text-zinc-800"}`}>
              METHODOLOGY
            </span>
            <h2 className={`text-sm font-semibold tracking-wider uppercase ${activeSlideIndex === 0 ? "text-white" : "text-[#002b6b]"}`}>
              {activeSlideIndex === 0 ? "Introduction" : `Stage ${stages[activeSlideIndex - 1].num}`}
            </h2>
          </div>

          Numeric Indicator
          <div className={`flex items-center gap-4 text-sm font-mono ${activeSlideIndex === 0 ? "text-white" : "text-zinc-800"}`}>
            <span className={`font-bold text-sm ${activeSlideIndex === 0 ? "text-white" : "text-zinc-950"}`}>
              {String(activeSlideIndex).padStart(2, "0")}
            </span>
            <div className="w-10 h-0.5 bg-zinc-200/30 relative">
              <div 
                className="absolute left-0 top-0 h-full bg-[#004AAD] transition-all duration-300"
                style={{ width: `${(activeSlideIndex / (totalSlidesCount - 1)) * 100}%` }}
              />
            </div>
            <span>{String(totalSlidesCount - 1).padStart(2, "0")}</span>
          </div> */}
        </div>

        {/* Slide Wrapper (flex row on desktop, flex column vertical on mobile) */}
        <div
          ref={sliderRef}
          className={
            isMobile
              ? "flex flex-col w-full px-8 gap-20 bg-white"
              : "flex h-screen w-max will-change-transform items-center"
          }
        >
          {/* Slide 0: Banner */}
          <HowWeWorkBanner isMobile={isMobile} />

          {/* Slides 1-10: Stages */}
          {stages.map((stage) => (
            <HowWeWorkStageCard
              key={stage.num}
              stage={stage}
              isMobile={isMobile}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
