"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/ui/Button";

interface AnnouncementData {
  title?: string;
  heading?: string;
  description?: string;
  image?: string;
}

interface ProductResponse {
  announcement?: AnnouncementData;
}

export default function ServicesOverview({ announcement }: ProductResponse) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (bgRef.current) {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -20 },
        {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: bgRef.current.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section className="relative w-full py-20 md:py-28 px-8 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div ref={bgRef} className="absolute inset-0 scale-[1.3] will-change-transform">
          <Image
            src={announcement?.image || "/announcement/bg-2.png"}
            alt={announcement?.title || ''}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-start text-left gap-4">
          <p className="text-zinc-100 text-[10px] tracking-[0.4em] uppercase">{announcement?.title}</p>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white normal-case leading-tight max-w-md [&_strong]inline-block [&_strong]font-medium [&_strong]text-white/90 [&_strong]animate-fade-in-up"
            dangerouslySetInnerHTML={{ __html: announcement?.heading || '' }} />
        </div>
        <div className="flex flex-col items-start md:items-end text-left md:text-right gap-6">
          <div className="text-zinc-200 text-sm md:text-base leading-relaxed max-w-md font-normal normal-case"dangerouslySetInnerHTML={{ __html: announcement?.description || '' }} />
          <Button href="#cta" variant="secondary" className="mt-2">
            Get a free quote
          </Button>
        </div>
      </div>
    </section>
  );
}
