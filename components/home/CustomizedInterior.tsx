"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Pointer from "@/components/ui/Pointer";
import TypewriterTitle from "@/components/ui/TypewriterTitle";

interface PointerItem {
  title: string;
  desc: string;
  x: string;
  y: string;
  linePath: string;
  tooltipStyle?: {
    left?: string;
    top?: string;
    [key: string]: string | undefined;
  };
}

interface CustomizedItem {
  title: string;
  description: string;
  image: string;
  link?: string;
  pointers?: PointerItem[];
}

interface CustomizedData {
  customized?: CustomizedItem[];
}

export default function CustomizedInterior({ customized }: CustomizedData) {
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const items = customized && customized.length > 0 ? customized : [];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      imageRefs.current.forEach((imgRef) => {
        if (!imgRef) return;

        gsap.fromTo(
          imgRef,
          { yPercent: -15, force3D: true },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: imgRef.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [items]);

  return (
    <section id="customized-interior" className="py-24 md:py-32 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3">
            SPECIALTIES
          </span>
          <TypewriterTitle
            as="h2"
            text="Customized Interior"
            className="text-3xl md:text-4xl font-normal tracking-tight text-zinc-900 uppercase mb-3"
          />
          <p className="text-zinc-950 text-sm md:text-base font-normal max-w-xl">
            A new material-engineered approach to interiors in Kerala.
          </p>
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, idx) => {
            const href =
              item.link ||
              `/customized-interior/${item.title
                .toLowerCase()
                .replace(/\s+/g, "-")}`;

            // Parse pointers if API returns them as a JSON string
            const activePointers: PointerItem[] =
              typeof item.pointers === "string"
                ? JSON.parse(item.pointers)
                : item.pointers || [];

            return (
              <div key={item.title || idx} className="overflow-hidden">
                <div className="relative aspect-[5/4] w-full overflow-hidden group">
                  <div
                    ref={(el) => {
                      imageRefs.current[idx] = el;
                    }}
                    className="absolute inset-0 scale-[1.2] will-change-transform"
                  >
                    <Image
                      src={item.image || "/works/living/living2.jpg"}
                      alt={item.title}
                      fill
                      quality={90}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Dynamic Interactive Pointers */}
                  <div className="absolute inset-0 z-20 hidden md:block">
                    {activePointers.map((p, pIdx) => (
                      <Pointer
                        key={pIdx}
                        x={p.x}
                        y={p.y}
                        title={p.title}
                        desc={p.desc}
                        linePath={p.linePath}
                        tooltipStyle={p.tooltipStyle}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-xl md:text-2xl font-normal tracking-tight mb-2 uppercase text-zinc-900">
                    {item.title}
                  </h3>
                  <div
                    className="text-zinc-950 text-sm leading-relaxed mb-6 max-w-sm normal-case"
                    dangerouslySetInnerHTML={{ __html: item?.description || "" }}
                  />
                  <Button href={href} variant="primary">
                    Discover more
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}