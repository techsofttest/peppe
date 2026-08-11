"use client";

import React from "react";
import Image from "next/image";
import TypewriterTitle from "@/components/ui/TypewriterTitle";

interface PageBannerProps {
  subtitle: string;
  title: string;
  bgImage: string;
  targetId: string;
}

export default function PageBanner({ subtitle, title, bgImage, targetId }: PageBannerProps) {
  const handleScroll = () => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[50vh] sm:h-[65vh] lg:h-[80vh] min-h-[350px] sm:min-h-[450px] lg:min-h-[500px] flex flex-col justify-center text-white select-none">
      {/* Background Image (Absolute on mobile to prevent rendering behind body backgrounds, fixed on desktop) */}
      <div className="absolute md:fixed inset-0 h-full w-full -z-10">
        <Image
          src={bgImage}
          alt={title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="max-w-xl">
          <span className="text-white text-[10px] tracking-[0.6em] uppercase block mb-4">
            {subtitle}
          </span>
          <TypewriterTitle
            as="h1"
            text={title}
            className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-wider uppercase mb-6"
          />
        </div>
      </div>

      {/* Central architectural arrow starting from the center of the banner */}
      <div
        onClick={handleScroll}
        className="hidden sm:flex absolute top-1/2 bottom-8 left-1/2 -translate-x-1/2 w-12 flex flex-col justify-between items-center cursor-pointer group z-20"
      >
        {/* Vertical line that fills the height and terminates at the arrowhead */}
        <div className="relative w-[2px] flex-grow bg-white/20 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[150px] bg-gradient-to-b from-transparent via-white to-transparent -translate-y-full animate-[scrollLine_2.5s_linear_infinite]" />
        </div>

        {/* Arrow Head (V-shape) at the bottom */}
        <div className="flex flex-col items-center gap-1.5 mt-3 select-none">
          <svg className="w-6 h-6 text-white group-hover:text-white transition-colors duration-300 transform group-hover:translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[8px] uppercase tracking-[0.4em] text-white group-hover:text-white transition-colors duration-300">
            Explore
          </span>
        </div>
      </div>
    </section>
  );
}
