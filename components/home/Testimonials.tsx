"use client";

import React, { useState } from "react";
import Image from "next/image";
import TypewriterTitle from "@/components/ui/TypewriterTitle";
import CarouselButton from "@/components/ui/CarouselButton";
import { Star } from "lucide-react";

interface TestimonialItem {
  id: number;
  image?: string | null;
  badge: string | null;
  quote: string;
  author: string;
  role: string;
  rating: string;
}
interface tesData{
  testimony:TestimonialItem[];
}

const partnerLogos = [
  "KHAITAN ARCHITECTS",
  "KERALA HOMES",
  "STUDIO COCHIN",
  "URBAN LIVING",
  "DECOR CRAFT",
];

// Component for Thick, Irregular, Asymmetrical Waves background tilted to the right
function ThickWavesBackground() {
  return (
    <div className="absolute inset-0 bg-[#030914] z-0 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none scale-[1.35] rotate-[15deg] translate-x-8"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
      >
        <path
          d="M -150 700 C 100 450, 40 160, 360 -140 M 180 750 C 480 380, 220 80, 700 -120 M 520 780 C 820 340, 560 40, 1040 -100"
          fill="none"
          stroke="white"
          strokeWidth="42"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function Testimonials({testimony}:tesData) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"left" | "right">("right");

  const prev = () => {
    setSlideDir("left");
    setCurrentIndex((prevIdx) => (prevIdx - 1 + testimony.length) % testimony.length);
  };
  const next = () => {
    setSlideDir("right");
    setCurrentIndex((prevIdx) => (prevIdx + 1) % testimony.length);
  };

  const upcomingIndex = (currentIndex + 1) % testimony.length;
  const previousIndex = (currentIndex - 1 + testimony.length) % testimony.length;

  const current = testimony[currentIndex];
  const upcoming = testimony[upcomingIndex];
  const previous = testimony[previousIndex];

  return (
    <section id="testimonials" className="py-24 md:py-32 px-8 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">

        {/* Section Header */}
        <span className="text-zinc-900 text-sm tracking-[0.4em] uppercase block mb-3 font-medium">
          WALL OF LOVE
        </span>
        <TypewriterTitle
          as="h2"
          text="Why Clients Choose Peppe"
          className="text-3xl md:text-5xl font-normal tracking-tight text-zinc-900 uppercase mb-16"
        />

        {/* Card Stack Container */}
        <div className="relative w-full max-w-2xl md:max-w-3xl mx-auto min-h-[340px] md:min-h-[380px]">

          {/* UPCOMING CARD */}
          <div
            onClick={next}
            title="Click to view upcoming testimonial"
            className="hidden lg:flex absolute top-3 bottom-3 right-[calc(100%+24px)] w-[360px] xl:w-[440px] z-10 opacity-35 hover:opacity-75 transition-all duration-500 cursor-pointer origin-right rotate-[4deg] rounded-none overflow-hidden border border-zinc-800 bg-[#030914] p-6 text-left flex-col justify-between"
          >
            {upcoming.image ? (
              <>
                <Image src={upcoming.image} alt={upcoming.author} fill className="object-cover" sizes="440px" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/75 to-[#030914]/40 z-10" />
              </>
            ) : (
              <ThickWavesBackground />
            )}
            <div className="relative z-20 flex gap-0.5 pb-1">
              {Array.from({ length: parseInt(upcoming.rating) }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 stroke-none" />
              ))}
            </div>
            <div className="relative z-20 my-auto py-2">
              <p className="text-sm md:text-sm font-light leading-relaxed text-white/90 line-clamp-2">
                &ldquo;{upcoming.quote}&rdquo;
              </p>
            </div>
            <div className="relative z-20">
              <h4 className="text-sm font-medium uppercase text-white/90">{upcoming.author}</h4>
            </div>
          </div>

          {/* MAIN CENTERED COMPACT CARD WITH SLIDE-IN ANIMATION */}
          <div
            key={current.id}
            className={`relative z-30 w-full aspect-[16/9] min-h-[340px] md:min-h-[380px] rounded-none border border-[#004AAD]/30 shadow-2xl bg-[#030914] flex flex-col justify-between p-6 md:p-10 text-left transition-all duration-500`}
          >
            {/* Animation Wrapper */}
            <div className={`absolute inset-0 transition-all duration-500 ease-out ${slideDir === 'right' ? 'animate-[slideOutToRight_0.5s_ease-out_forwards]' : 'animate-[slideOutToLeft_0.5s_ease-out_forwards]'}`} />

            {/* Card Background */}
            {current.image ? (
              <>
                <Image
                  src={current.image}
                  alt={current.author}
                  fill
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-cover transition-opacity duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/75 to-[#030914]/40 z-10" />
              </>
            ) : (
              <ThickWavesBackground />
            )}

            {/* Card Header Stars */}
            <div className="relative z-20 flex gap-0.5 pb-1">
              {Array.from({ length: parseInt(current.rating) }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 stroke-none" />
              ))}
            </div>

            {/* Quote Content */}
            <div className="relative z-20 my-auto py-4">
              <p className="text-base md:text-xl lg:text-2xl font-light leading-relaxed text-white max-w-xl">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>

            {/* Card Author Footer */}
            <div className="relative z-20 flex items-end justify-between">
              <div>
                <h3 className="text-sm md:text-sm font-semibold tracking-wider uppercase text-white mb-0.5">
                  {current.author}
                </h3>
                <p className="text-sm md:text-sm text-white font-normal normal-case">
                  {current.role}
                </p>
              </div>

              {/* Carousel Arrow Controls */}
              <div className="flex items-center gap-2">
                <CarouselButton
                  direction="prev"
                  onClick={prev}
                  ariaLabel="Previous testimonial"
                />
                <CarouselButton
                  direction="next"
                  onClick={next}
                  ariaLabel="Next testimonial"
                />
              </div>
            </div>

          </div>

          {/* PREVIOUS CARD */}
          <div
            onClick={prev}
            title="Click to view previous testimonial"
            className="hidden lg:flex absolute top-3 bottom-3 left-[calc(100%+24px)] w-[360px] xl:w-[440px] z-10 opacity-35 hover:opacity-75 transition-all duration-500 cursor-pointer origin-left -rotate-[4deg] rounded-none overflow-hidden border border-zinc-800 bg-[#030914] p-6 text-left flex-col justify-between"
          >
            {previous.image ? (
              <>
                <Image src={previous.image} alt={previous.author} fill className="object-cover" sizes="440px" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/75 to-[#030914]/40 z-10" />
              </>
            ) : (
              <ThickWavesBackground />
            )}
            <div className="relative z-20 flex gap-0.5 pb-1">
              {Array.from({ length: parseInt(previous.rating) }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 stroke-none" />
              ))}
            </div>
            <div className="relative z-20 my-auto py-2">
              <p className="text-sm md:text-sm font-light leading-relaxed text-white/90 line-clamp-2">
                &ldquo;{previous.quote}&rdquo;
              </p>
            </div>
            <div className="relative z-20">
              <h4 className="text-sm font-medium uppercase text-white/90">{previous.author}</h4>
            </div>
          </div>

        </div>

        {/* Carousel Pagination Indicator Dots */}
        <div className="flex items-center gap-2 mt-8">
          {testimony.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setSlideDir(i > currentIndex ? "right" : "left");
                setCurrentIndex(i);
              }}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1 transition-all duration-300 rounded-none cursor-pointer ${i === currentIndex ? "w-8 bg-zinc-900" : "w-3 bg-zinc-300 hover:bg-zinc-500"
                }`}
            />
          ))}
        </div>

        {/* Partner Logos Bar at Bottom */}
        {/* <div className="w-full pt-16 md:pt-20 mt-16 border-t border-zinc-100 flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
          {partnerLogos.map((logo, idx) => (
            <span
              key={idx}
              className="text-sm font-mono font-bold tracking-[0.25em] text-zinc-950 uppercase"
            >
              {logo}
            </span>
          ))}
        </div> */}

      </div>

      {/* Embedded keyframe animation styles for slide-in */}
      <style jsx global>{`
        @keyframes slideOutToLeft {
          from {
            transform: translateX(0) rotate(0deg);
            opacity: 1;
          }
          to {
            transform: translateX(calc(-100% - 24px)) rotate(4deg);
            opacity: 0.35;
          }
        }
        @keyframes slideOutToRight {
          from {
            transform: translateX(0) rotate(0deg);
            opacity: 1;
          }
          to {
            transform: translateX(calc(100% + 24px)) rotate(-4deg);
            opacity: 0.35;
          }
        }
      `}</style>
    </section>
  );
}
