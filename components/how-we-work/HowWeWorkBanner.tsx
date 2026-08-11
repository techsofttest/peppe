import React from "react";
import Image from "next/image";

interface HowWeWorkBannerProps {
  isMobile: boolean;
}

export default function HowWeWorkBanner({ isMobile }: HowWeWorkBannerProps) {
  return (
    <div
      className={
        isMobile
          ? "w-[calc(100%+4rem)] -mx-8 -mt-24 min-h-[500px] h-[65vh] flex flex-col justify-end items-center pb-12 px-6 text-white relative rounded-none overflow-hidden"
          : "horizontal-slide w-screen h-screen flex-shrink-0 flex flex-col justify-end items-center pb-24 px-8 text-white relative"
      }
    >
      {/* Full Width Image BG */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/works/living/living2.jpg"
          alt="How We Work Introduction Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-black/85" />
      </div>

      {/* Banner Text Overlay content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="max-w-xl text-left">
          <span className="text-white/90 text-[10px] tracking-[0.6em] uppercase block mb-4">
            THE METHODOLOGY
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-wider uppercase mb-6 leading-tight">
            Artistry, Expertise & Trust
          </h1>
        </div>
      </div>

      {/* Scroll Prompt Arrow (desktop only) */}
      {!isMobile && (
        <div className="absolute bottom-1/2 right-8 flex -translate-y-1/2 transform flex-col items-center">
          <svg className="h-5 w-5 animate-pulse text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
}
