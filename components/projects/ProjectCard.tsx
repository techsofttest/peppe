"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Project {
      title: string;
      image: string;
      sub_title:string;
      num: number;
      img1: string;
      img2: string;
      slug:string;
}

interface ProjectCardProps {
  project: Project;
  isAlternative: boolean;
}

export default function ProjectCard({ project, isAlternative }: ProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (imageWrapperRef.current && containerRef.current) {
      gsap.fromTo(
        imageWrapperRef.current,
        {
          yPercent: -4,
          force3D: true,
        },
        {
          yPercent: 4,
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

  const aspectClass = isAlternative ? "aspect-[3/4]" : "aspect-[4/3]";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="flex flex-col group cursor-pointer"
    >
      {/* Sliding & Parallax Image Container */}
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden bg-zinc-100 border border-zinc-100 ${aspectClass}`}
      >
        {/* Parallax wrapper extends outside the boundary to support scroll offsets */}
        <div
          ref={imageWrapperRef}
          className="absolute inset-x-0 -top-[4%] h-[108%] w-full will-change-transform"
        >
          {/* Primary Image - crops upwards on hover (no zoom) */}
          <div className="absolute inset-0 z-10 transition-[clip-path] duration-[1200ms] ease-[cubic-bezier(0.25,1,0.3,1)] [clip-path:inset(0_0_0_0)] group-hover:[clip-path:inset(0_0_100%_0)]">
            <Image
              src={project.img1}
              alt={`${project.title} `}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Secondary Image - pushes upward on hover */}
          <div className="absolute inset-0 z-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.3,1)] translate-y-6 group-hover:translate-y-0">
            <Image
              src={project.img2}
              alt={`${project.title} details`}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>

      </div>

      {/* Card Label & Meta (As styled in reference image) */}
      <div className="flex items-center gap-4 mt-6">
        {/* Large Serif Number */}
        <span className="text-4xl md:text-7xl font-serif font-light text-[#004AAD] leading-none select-none">
          {project.num}.
        </span>

        {/* Stacked Project details */}
        <div className="flex flex-col select-none pt-1">
          <span className="text-[12px] font-bold tracking-widest text-zinc-900 uppercase leading-snug">
            {project.title}
          </span>
          <span className="text-[12px] font-bold tracking-widest text-zinc-900 uppercase leading-snug">
            {project.sub_title}
          </span>
        </div>
      </div>

    </Link>
  );
}
