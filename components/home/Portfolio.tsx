"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import TypewriterTitle from "@/components/ui/TypewriterTitle";
const layouts = [
  {
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/3]",
    pt: "",
  },
  {
    colSpan: "md:col-span-5",
    aspect: "aspect-[3/4]",
    pt: "md:pt-24",
  },
  {
    colSpan: "md:col-span-5",
    aspect: "aspect-[3/4]",
    pt: "",
  },
  {
    colSpan: "md:col-span-7",
    aspect: "aspect-[16/17]",
    pt: "md:pt-16",
  },
];
interface ProjectItem {
  title: string;
  slug: string;
  sub_title: string;
  image: string;
}

interface ProjectData {
  project?: ProjectItem[];
}
export default function Portfolio({project} : ProjectData) {

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 px-8 relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/page-bg/closeup-marble-textured.jpg')" }}
    >
      <div className="absolute inset-0 bg-white/30" />
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-zinc-900 text-sm tracking-[0.4em] uppercase block mb-3">PORTFOLIO</span>
          <TypewriterTitle
            as="h2"
            text="Selected Works"
            className="text-3xl md:text-4xl font-normal tracking-tight text-zinc-900 uppercase"
          />
        </div>

        {/* Asymmetric Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
            {project?.map((item, idx) => {
  const layout = layouts[idx % layouts.length];

  return (
            <div key={item.title} className={`${layout.colSpan} ${layout.pt} flex flex-col`}>
              <div
                className={`group block relative overflow-hidden bg-zinc-950 ${layout.aspect} w-full`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300" />

                {/* Black accent hue overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Text overlay inside image */}
                <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col items-start gap-3 text-white">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-mono tracking-[0.25em] text-white uppercase">
                      {(idx + 1).toString().padStart(2, "0")} // {item.sub_title}
                    </span>
                    <h3 className="text-base md:text-lg font-medium tracking-wide uppercase text-white group-hover:translate-x-1 transition-transform duration-300">
                      {item.title}
                    </h3>
                  </div>

                  <Button href={`/projects/${item.slug}`} variant="tertiary" className="mt-1 !text-white border border-white/40">
                    See Details
                  </Button>
                </div>
              </div>
            </div>
           );
})}
        </div>

        {/* Bottom CTA to view all portfolio works */}
        <div className="flex justify-center pt-16 md:pt-20">
          <Button href="/projects" variant="primary">
            View All Works
          </Button>
        </div>

      </div>
    </section>
  );
}
