"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Pointer from "@/components/ui/Pointer";
import TypewriterTitle from "@/components/ui/TypewriterTitle";

const kitchenPointers = [
  {
    x: "55%",
    y: "50%",
    title: "Cochin Built",
    desc: "Refined local carpentry fit-outs.",
    tooltipDir: "top" as const,
  },
];

const chairPointers = [
  {
    x: "48%",
    y: "60%",
    title: "Bespoke Sofa",
    desc: "Personalized shapes & structures.",
    tooltipDir: "top" as const,
  },
];

interface Metric {
  label: string;
  value: number;
}

interface PhilosophyData {
  badge?: string;
  title?: string;
  description?: string;
  image?: string;
}

interface RefiningData {
  heading?: string;
  description?: string;
  image?: string;
}

interface AboutProps {
  metrics?: Metric[];
  philosophy?: PhilosophyData;
  refining?: RefiningData;
}

// ---------------------------------------------------------------------------
// Reusable animated count-up component driven by IntersectionObserver
// ---------------------------------------------------------------------------
function Counter({ target, duration = 1500, suffix = "+" }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            // Easing function (outQuad) for a premium smooth slowdown
            const easeProgress = percentage * (2 - percentage);
            setCount(Math.floor(easeProgress * target));

            if (progress < duration) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function About({ metrics, philosophy, refining }: AboutProps) {
  const kitchenImgRef = useRef<HTMLDivElement>(null);
  const chairImgRef = useRef<HTMLDivElement>(null);

  // Fallback defaults for dynamic metric counts if not passed via props
  const defaultMetrics: Metric[] = [
    { label: "Projects", value: 300 },
    { label: "Clients", value: 60 },
    { label: "Countries", value: 20 },
    { label: "Team members", value: 20 },
  ];

  const activeMetrics = metrics && metrics.length > 0 ? metrics : defaultMetrics;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (kitchenImgRef.current) {
        gsap.fromTo(
          kitchenImgRef.current,
          { yPercent: -15, force3D: true },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: kitchenImgRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (chairImgRef.current) {
        gsap.fromTo(
          chairImgRef.current,
          { yPercent: -15, force3D: true },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: chairImgRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-8 relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/page-bg/closeup-marble-textured.jpg')" }}
    >
      {/* White overlay for readability */}
      <div className="absolute inset-0 bg-white/30" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Heading & Philosophy */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            {philosophy?.badge && (
              <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3">
                {philosophy.badge}
              </span>
            )}
            
            <TypewriterTitle
              as="h2"
              text={philosophy?.title || "Crafting Spaces"}
              className="text-3xl md:text-4xl font-normal tracking-tight leading-snug text-zinc-900 mb-4"
            />

            {/* {philosophy?.quote && (
              <p className="text-zinc-900 font-medium text-base leading-relaxed normal-case mb-3">
                {philosophy.quote}
              </p>
            )} */}

            {philosophy?.description && (
              <p className="text-zinc-950 text-sm leading-relaxed normal-case">
                {philosophy.description}
              </p>
            )}
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-4 lg:pt-12">
            <div className="relative aspect-[3/4] w-full bg-zinc-100 overflow-hidden">
              <div ref={kitchenImgRef} className="absolute inset-0 scale-[1.2] will-change-transform">
                <Image
                  src={philosophy?.image || "/works/kitchen/kitchen1.jpg"}
                  alt="Kitchen craftsmanship"
                  fill
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute inset-0 z-20 hidden md:block">
                {kitchenPointers.map((p, i) => (
                  <Pointer
                    key={i}
                    x={p.x}
                    y={p.y}
                    title={p.title}
                    desc={p.desc}
                    tooltipDir={p.tooltipDir}
                  />
                ))}
              </div>
            </div>

            <h3 className="text-xl font-normal tracking-tight text-zinc-900 mt-8 mb-4">
              {refining?.heading || "Refining Interiors"}
            </h3>
            <p className="text-zinc-950 text-sm leading-relaxed mb-6">
              {refining?.description ||
                "Established in 2017, we design and manufacture residence and commercial furniture. Specialist carpenters and interior architects based in Cochin."}
            </p>
            <div>
              <Button href="/about" variant="primary">
                Discover more
              </Button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 lg:pt-36">
            <div className="relative aspect-[3/4] w-full bg-zinc-100 overflow-hidden">
              <div ref={chairImgRef} className="absolute inset-0 scale-[1.2] will-change-transform">
                <Image
                  src={refining?.image || "/works/living/living1.jpg"}
                  alt="Bespoke furniture styling"
                  fill
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute inset-0 z-20 hidden md:block">
                {chairPointers.map((p, i) => (
                  <Pointer
                    key={i}
                    x={p.x}
                    y={p.y}
                    title={p.title}
                    desc={p.desc}
                    tooltipDir={p.tooltipDir}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Metric Counts bottom grid section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 md:pt-24 mt-20 border-t border-zinc-100">
          {activeMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col items-center text-center gap-2 ${
                idx !== 0 ? "border-l border-zinc-200" : ""
              }`}
            >
              <span className="text-3xl md:text-5xl font-light text-zinc-900 tracking-tight">
                <Counter target={metric.value} />
              </span>
              <span className="text-zinc-900 text-sm tracking-wide font-normal normal-case">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}