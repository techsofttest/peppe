"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ContentSectionProps {
  announcement: {
    description: string;
    image: string;
  } | null;
}

export default function ContentSection({ announcement }: ContentSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (imageRef.current && containerRef.current) {
      gsap.fromTo(
        imageRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section ref={containerRef} className="bg-white relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[100vh]">
        {/* Left: Content */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 space-y-6 normal-case order-last md:order-first">
          <div className="text-zinc-950 text-base font-normal leading-relaxed"   dangerouslySetInnerHTML={{ __html: announcement?.description || "" }} />
        </div>
        {/* Right: Image */}
        <div className="relative min-h-[300px] md:min-h-full overflow-hidden">
          <div ref={imageRef} className="absolute inset-0 scale-[1.2]">
            <Image
              src={announcement?.image || ''}
              alt="Bespoke living room furniture"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
