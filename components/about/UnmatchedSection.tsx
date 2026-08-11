"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface MetricItem {
  target: number;
  suffix?: string;
  label: string;
}

interface CounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

// Reusable animated count-up component
function Counter({ target, suffix = "", duration = 1500 }: CounterProps) {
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

            // Easing function (outQuad) for smooth slowdown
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

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
}

interface UnmatchedSectionProps {
  about?: {
    description?: string;
    image?: string;
  };
  metrics?: MetricItem[];
}

export default function UnmatchedSection({ about, metrics = [] }: UnmatchedSectionProps) {
  return (
    <section id="story" className="relative z-10 bg-[#004AAD] text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[100vh]">
        
        {/* Left: Image */}
        <div className="relative min-h-[300px] md:min-h-full">
          {about?.image && (
            <Image
              src={about.image}
              alt="About illustration"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
        </div>

        {/* Right: Content */}
        <div className="flex flex-col justify-center p-12 md:p-16 lg:p-24">
          <div className="max-w-xl">
            {/* Safe HTML rendering */}
            <div
              className="text-white/90 text-base font-normal leading-relaxed mb-12"
              dangerouslySetInnerHTML={{ __html: about?.description || "" }}
            />

            {/* Dynamic Metric Counts grid */}
            {metrics.length > 0 && (
              <div className="grid grid-cols-2 gap-8 pt-10 border-t border-white/20">
                {metrics.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col gap-1 ${
                      idx % 2 !== 0 ? "border-l border-white/10 pl-4" : ""
                    }`}
                  >
                    <span className="text-3xl md:text-5xl font-light text-white tracking-tight">
                      <Counter target={item.target} suffix={item.suffix} />
                    </span>
                    <span className="text-white text-sm tracking-wide font-normal normal-case">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}