"use client";

import React, { useState } from "react";
import Image from "next/image";
import Pointer from "@/components/ui/Pointer";
import CarouselButton from "@/components/ui/CarouselButton";

// --- Data ---
type Pointer = {
  x: string;
  y: string;
  title: string;
  category: string;
  desc: string;
  tooltipDir: "left" | "right" | "top";
};

type Slide = {
  id: number;
  image: string;
  alt: string;
  pointers: Pointer[];
};

const slides: Slide[] = [
  {
    id: 1,
    image:
      "/hero-section/h1.png",
    alt: "Luxury living room with modern furniture",
    pointers: [
      {
        x: "18%",
        y: "62%",
        title: "Wooden Cupboard",
        category: "Storage",
        desc: "Handcrafted wooden storage cupboard.",
        tooltipDir: "right",
      },
      {
        x: "48%",
        y: "70%",
        title: "Dining Table",
        category: "Dining",
        desc: "Handcrafted wooden dining table.",
        tooltipDir: "top",
      },
      {
        x: "82%",
        y: "75%",
        title: "Table with Drawer",
        category: "Tables",
        desc: "Custom wooden table featuring integrated storage drawer.",
        tooltipDir: "left",
      },
    ],
  },
  {
    id: 2,
    image:
      "/hero-section/h2.png",
    alt: "Elegant bedroom interior design",
    pointers: [
      {
        x: "35%",
        y: "70%",
        title: "Bed",
        category: "Bedroom",
        desc: "Bespoke handcrafted wooden bed.",
        tooltipDir: "right",
      },
      {
        x: "60%",
        y: "75%",
        title: "Bedroom Chair",
        category: "Seating",
        desc: "Comfortable accent chair for the bedroom.",
        tooltipDir: "left",
      },
    ],
  },
  {
    id: 3,
    image:
      "/hero-section/h3.png",
    alt: "Modern interior design with premium mirror",
    pointers: [
      {
        x: "50%",
        y: "65%",
        title: "Premium Mirror",
        category: "Decor",
        desc: "Architectural premium mirror feature.",
        tooltipDir: "top",
      },
      {
        x: "15%",
        y: "60%",
        title: "Window Curtain",
        category: "Decor",
        desc: "Custom window curtains designed for ambient lighting control.",
        tooltipDir: "right",
      },
    ],
  },
  {
    id: 4,
    image:
      "/hero-section/h4.png",
    alt: "Kitchen dining & work area fit-out",
    pointers: [
      {
        x: "52%",
        y: "65%",
        title: "Kitchen Dining Table",
        category: "Dining",
        desc: "Custom kitchen dining table setup.",
        tooltipDir: "top",
      },
      {
        x: "12%",
        y: "78%",
        title: "Kitchen Work Area",
        category: "Kitchen",
        desc: "Dedicated kitchen workstation counter & cabinetry.",
        tooltipDir: "right",
      },
    ],
  },
];



export default function ProductInspiration() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prev = () =>
    setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);
  const next = () =>
    setCurrentSlide((p) => (p + 1) % slides.length);

  const slide = slides[currentSlide];

  return (
    <section
      id="inspiration"
      className="hidden md:block w-full relative overflow-hidden bg-zinc-950"
    >
      {/* Section Label */}
      <div className="absolute top-6 left-8 z-30">
        <span className="text-white text-[10px] tracking-[0.4em] uppercase font-medium">
          Product Inspirations
        </span>
      </div>

      {/* Slide counter */}
      <div className="absolute top-6 right-8 z-30">
        <span className="text-white text-[10px] tracking-[0.3em] font-medium uppercase tabular-nums">
          {String(currentSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
      </div>

      {/* Fullscreen Slide Image */}
      <div className="relative w-full aspect-[16/9] max-w-[1920px] mx-auto select-none">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            {/* Subtle dark gradient overlay for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-zinc-950/20 z-10" />

            {/* Hotspot Pointers — only active on current slide */}
            {i === currentSlide && (
              <div className="absolute inset-0 z-20">
                {s.pointers.map((pointer, pi) => (
                  <Pointer
                    key={pi}
                    x={pointer.x}
                    y={pointer.y}
                    title={pointer.title}
                    desc={pointer.desc}
                    category={pointer.category}
                    tooltipDir={pointer.tooltipDir}
                  />
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Prev Arrow */}
        <CarouselButton
          direction="prev"
          onClick={prev}
          ariaLabel="Previous slide"
          className="!absolute !left-4 md:!left-6 !right-auto !top-1/2 -translate-y-1/2 z-30"
        />

        {/* Next Arrow */}
        <CarouselButton
          direction="next"
          onClick={next}
          ariaLabel="Next slide"
          className="!absolute !right-4 md:!right-6 !left-auto !top-1/2 -translate-y-1/2 z-30"
        />

        {/* Dot indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-0.5 transition-all duration-300 rounded-full ${i === currentSlide
                ? "w-8 bg-white"
                : "w-3 bg-white/40 hover:bg-white/60"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
