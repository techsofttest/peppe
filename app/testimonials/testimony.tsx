"use client";

import React, { useState } from "react";
import Image from "next/image";
import PageBanner from "@/components/global/PageBanner";
import CTA from "@/components/home/CTA";
import { Star } from "lucide-react";
import Button from "@/components/ui/Button";

interface TestimonialItem {
  id: number;
  image?: string | null;
  badge: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  authorImage?: string | null;
   cta:{
    badge: string;
    title: string;
    description: string;
    image: string;
  }
}

export default function TestimonialsPage({testimony,cta}: {testimony: TestimonialItem[], cta: any}) {
  const [visibleCount, setVisibleCount] = useState(10);

  const visibleTestimonials = testimony.slice(0, visibleCount);

  return (
    <>
      {/* Reusable Page Banner */}
      <PageBanner
        subtitle="TESTIMONIALS"
        title="Client Stories"
        bgImage="/works/living/living6.jpg"
        targetId="testimonials-content"
      />

      {/* Main Testimonials Section */}
      <main id="testimonials-content" className="py-24 md:py-32 px-8 bg-white w-full select-none">
        <div className="max-w-7xl mx-auto">

          {/* Testimonials List - Single Column */}
          <div className="max-w-2xl mx-auto flex flex-col gap-16 md:gap-24 mb-16">
            {visibleTestimonials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col bg-transparent border-b border-zinc-100 pb-16 md:pb-24 last:border-zinc-0 last:pb-0"
              >
                {item.image && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden mb-8 bg-zinc-100 shadow-sm">
                    <Image
                      src={item.image}
                      alt={item.author}
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      className="object-cover"
                    />
                  </div>
                )}

                <p className="text-zinc-900 text-lg md:text-[22px] leading-relaxed normal-case mb-8 font-light text-left">
                  &ldquo;{item.quote.replace(/"/g, '')}&rdquo;
                </p>

                {/* Author & Star Row */}
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-3">
                    {item.authorImage && (
                      <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-zinc-100">
                        <Image
                          src={item.authorImage}
                          alt={item.author}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col items-start">
                      <h4 className="text-lg font-semibold text-[#002b6b] uppercase tracking-wider">
                        {item.author}
                      </h4>
                      <span className="text-sm text-zinc-900 tracking-wide normal-case block">
                        {item.role}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-0.5 pb-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-[24px] h-[24px] fill-amber-400 stroke-none" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < testimony.length && (
            <div className="flex justify-center mb-24">
              <Button
                variant="secondary"
                className="border-1 border-[#002b6b]"
                onClick={() => setVisibleCount((prev) => prev + 10)}
              >
                Load More
              </Button>
            </div>
          )}

        </div>
      </main>

      {/* CTA Section */}
      <CTA cta={cta} />
    </>
  );
}
