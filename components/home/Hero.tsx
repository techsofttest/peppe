"use client";

import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useConsultationModal } from "@/components/global/ConsultationModal";
import TypewriterTitle from "@/components/ui/TypewriterTitle";

export default function Hero() {
  const { openModal } = useConsultationModal();

  return (
    <section className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[90vh] min-h-[450px] sm:min-h-[550px] lg:min-h-[650px] flex flex-col justify-between p-8 md:p-12 overflow-hidden bg-zinc-950">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80"
        >
          <source src="/hero-section/b2.mp4" type="video/mp4" />
        </video>
        {/* Subtle dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
      </div>

      {/* Top Spacer to clear fixed header */}
      <div className="h-20" />

      {/* Hero Central Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mt-auto mb-2">
        {/* Left Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end gap-6 md:gap-12">
          <div className="max-w-3xl">
            <TypewriterTitle
              as="h1"
              text="Kerala’s first “Material-Engineered Interior Company”"
              className="text-4xl md:text-6xl lg:text-5xl font-light tracking-tight text-white normal-case leading-tight"
            />
          </div>
        </div>

        {/* <div className="flex flex-col items-start md:items-end gap-4">
          <Button onClick={openModal} variant="secondary">
            Book a Consultation
          </Button>
        </div> */}
      </div>

      {/* Footer Area */}
      <div className="relative z-20 flex justify-between items-center border-t border-white/10 pt-6 mt-12 text-[10px] tracking-[0.2em] text-zinc-800">
        <div className="flex flex-col items-start md:items-end gap-4">
          <Button href="/how-we-work" variant="secondary">
            See Works
          </Button>
        </div>

        <svg className="w-4 h-4 text-white animate-pulse" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" />
        </svg>
      </div>
    </section>
  );
}
