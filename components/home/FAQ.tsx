"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import TypewriterTitle from "@/components/ui/TypewriterTitle";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
interface FaqItem {
faq:{  title: string;
  desc: string;
  num:number;}[]
} 

export default function FAQ({faq}: FaqItem) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const imageRef = useRef<HTMLDivElement>(null);

  const toggleItem = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        {
          yPercent: -15,
          force3D: true,
        },
        {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section id="faq" className="w-full bg-white overflow-hidden flex flex-col md:flex-row p-0 m-0">

      {/* Left Column: Content Area with internal padding */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 md:py-24 max-w-3xl">

        <TypewriterTitle
          as="h2"
          text="Why work with us?"
          className="text-3xl md:text-4xl font-normal tracking-tight text-zinc-900 mb-10 normal-case"
        />

        {/* Accordion List */}
        <div className="flex flex-col mb-10">
          {faq.map((item: any, index: number) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={item.num}
                className="relative group py-5"
              >
                {/* Top Border Line (First Item Only) */}
                {index === 0 && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-zinc-200" />
                )}

                {/* Bottom Border Line (All Items) */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-zinc-200" />

                <button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-start text-left gap-5 focus:outline-none cursor-pointer"
                >
                  {/* Number Indicator Box */}
                  <div className={`w-9 h-9 border flex items-center justify-center text-sm font-mono transition-colors flex-shrink-0 ${isOpen
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-300 text-zinc-900 group-hover:border-zinc-500"
                    }`}>
                    {item.num}
                  </div>

                  {/* Title & Description Container */}
                  <div className="flex-grow pt-0.5">
                    <h3 className={`text-base md:text-lg font-normal tracking-normal transition-colors ${isOpen ? "text-zinc-900 font-medium" : "text-zinc-950 group-hover:text-zinc-900"
                      }`}>
                      {item.title}
                    </h3>

                    {/* Expandable description body */}
                    <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                      }`}>
                      <div className="overflow-hidden">
                        <p className="text-zinc-950 text-sm leading-relaxed normal-case pr-4 pb-1">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Button to read more FAQs */}
        <div className="flex justify-start pt-2">
          <Button href="/faq" variant="primary">
            READ MORE FAQS
          </Button>
        </div>

      </div>

      {/* Right Column: Full-height Edge-to-Edge Cover Image */}
      <div className="relative w-full md:w-1/2 min-h-[450px] md:min-h-[600px] flex-shrink-0 overflow-hidden">
        <div ref={imageRef} className="absolute inset-0 scale-[1.2] will-change-transform">
          <Image
            src="/works/bed-room/bed-room22.jpg"
            alt="Architectural space styling"
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>

    </section>
  );
}
