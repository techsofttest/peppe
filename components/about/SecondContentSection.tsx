"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SecondContentSectionProps {
  refining: {
    description: string;
    image: string;
  } | null;
}

export default function SecondContentSection({ refining }: SecondContentSectionProps) {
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
    <section ref={containerRef} className="relative z-10 bg-[#004AAD] text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[100vh]">
        {/* Left: Image */}
        <div className="relative min-h-[300px] md:min-h-full overflow-hidden">
          <div ref={imageRef} className="absolute inset-0 scale-[1.2]">
            <Image
              src={refining?.image || ''}
              alt="Excellent design services"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex flex-col justify-center p-12 md:p-16 lg:p-24">
          <div className="max-w-xl">
            <div className="text-white/90 text-base font-normal leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: refining?.description || "" }} />
            <Button
              href="#cta"
              variant="secondary"
              className="[&>span:last-child]:!bg-white [&>span:last-child]:!text-[#004AAD] border border-white hover:border-white"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
