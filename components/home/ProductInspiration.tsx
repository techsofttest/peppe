"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Pointer from "@/components/ui/Pointer";
import CarouselButton from "@/components/ui/CarouselButton";

type PointerData = {
  x: string;
  y: string;
  title: string;
  category: string;
  desc: string;
  tooltipDir: "left" | "right" | "top";
};

type Banner = {
  title: string;
  description: PointerData[];
  image: string;
};

export default function ProductInspiration() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL;

        const response = await fetch(`${baseUrl}/pages`);

        if (!response.ok) {
          throw new Error("Failed to fetch banner data");
        }

        const data = await response.json();

        console.log("Banner API response:", data);

        setBanners(data.banner || []);
      } catch (error) {
        console.error("Error fetching banner data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const prev = () => {
    setCurrentSlide((p) =>
      p === 0 ? banners.length - 1 : p - 1
    );
  };

  const next = () => {
    setCurrentSlide((p) =>
      p === banners.length - 1 ? 0 : p + 1
    );
  };

  if (loading) {
    return (
      <section
        id="inspiration"
        className="hidden md:block w-full aspect-[16/9] bg-zinc-950"
      />
    );
  }

  if (!banners.length) {
    return null;
  }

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

      {/* Slide Counter */}
      <div className="absolute top-6 right-8 z-30">
        <span className="text-white text-[10px] tracking-[0.3em] font-medium uppercase tabular-nums">
          {String(currentSlide + 1).padStart(2, "0")} /{" "}
          {String(banners.length).padStart(2, "0")}
        </span>
      </div>

      {/* Image Container */}
      <div className="relative w-full aspect-[16/9] max-w-[1920px] mx-auto select-none">

        {banners.map((banner, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === currentSlide
                ? "opacity-100 z-10"
                : "opacity-0 z-0"
            }`}
          >
            {/* Banner Image */}
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />

            {/* Dark Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-zinc-950/20 z-10" />

            {/* Hotspot Pointers */}
            {i === currentSlide && (
              <div className="absolute inset-0 z-20">
                {banner.description?.map((pointer, pi) => (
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

        {/* Previous Arrow */}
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

        {/* Dot Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-0.5 transition-all duration-300 rounded-full ${
                i === currentSlide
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