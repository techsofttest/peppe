"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TypewriterTitle from "@/components/ui/TypewriterTitle";

import {
  MessageSquare,
  Calculator,
  Compass,
  Layers,
  CheckSquare,
  FileText,
  Hammer,
  Truck,
  Wrench,
  Sparkles,
  LucideIcon,
} from "lucide-react";

interface StageItem {
  num: string;
  icon: string;
  desc: string;
  title: string;
}

interface StageData {
  stages?: StageItem[];
}

/*
|--------------------------------------------------------------------------
| Map API icon names to Lucide icons
|--------------------------------------------------------------------------
*/

const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  Calculator,
  Compass,
  Layers,
  CheckSquare,
  FileText,
  Hammer,
  Truck,
  Wrench,
  Sparkles,
};

export default function ProjectStages({ stages }: StageData) {
  const scrollSpaceRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const [activeStageIndex, setActiveStageIndex] = useState(0);

  /*
  |--------------------------------------------------------------------------
  | Prepare stages
  |--------------------------------------------------------------------------
  */

  const activeStages = useMemo(() => {
    return stages?.filter((stage) => stage) ?? [];
  }, [stages]);

  /*
  |--------------------------------------------------------------------------
  | GSAP horizontal scroll
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!activeStages.length) return;

    gsap.registerPlugin(ScrollTrigger);

    const scrollSpace = scrollSpaceRef.current;
    const slider = sliderRef.current;

    if (!scrollSpace || !slider) return;

    const getDwell = () => window.innerHeight;

    const getTravel = () =>
      Math.max(
        0,
        slider.scrollWidth - document.documentElement.clientWidth
      );

    const setHeight = () => {
      scrollSpace.style.height = `${
        window.innerHeight + getDwell() + getTravel()
      }px`;
    };

    setHeight();

    const ctx = gsap.context(() => {
      const cards = slider.querySelectorAll(".stage-card");

      if (!cards.length) return;

      gsap.to(slider, {
        x: () => -getTravel(),
        ease: "none",

        scrollTrigger: {
          trigger: scrollSpace,

          start: () => `top+=${getDwell()} top`,

          end: () =>
            `top+=${getDwell() + getTravel()} top`,

          scrub: 1,

          invalidateOnRefresh: true,

          onRefresh: setHeight,

          onUpdate: (self) => {
            const progress = self.progress;

            const activeIndex = Math.min(
              Math.floor(progress * cards.length),
              cards.length - 1
            );

            setActiveStageIndex(activeIndex);

            cards.forEach((card, index) => {
              const isActive = index === activeIndex;

              const stageNum =
                card.querySelector(".stage-number-text");

              const icon =
                card.querySelector(".stage-icon");

              if (isActive) {
                if (stageNum) {
                  gsap.to(stageNum, {
                    color: "#ffffff",
                    opacity: 0.9,
                    duration: 0.25,
                    overwrite: "auto",
                  });
                }

                if (icon) {
                  gsap.to(icon, {
                    color: "#ffffff",
                    scale: 1.15,
                    opacity: 0.9,
                    duration: 0.25,
                    overwrite: "auto",
                  });
                }
              } else {
                if (stageNum) {
                  gsap.to(stageNum, {
                    color: "#ffffff",
                    opacity: 0.35,
                    duration: 0.25,
                    overwrite: "auto",
                  });
                }

                if (icon) {
                  gsap.to(icon, {
                    color: "#ffffff",
                    scale: 1,
                    opacity: 0.35,
                    duration: 0.25,
                    overwrite: "auto",
                  });
                }
              }
            });
          },
        },
      });
    }, scrollSpace);

    return () => {
      ctx.revert();
    };
  }, [activeStages]);

  /*
  |--------------------------------------------------------------------------
  | Empty state
  |--------------------------------------------------------------------------
  */

  if (!activeStages.length) {
    return null;
  }

  return (
    <div ref={scrollSpaceRef} id="stages">
      <section
        className="
          sticky top-0
          h-[115vh] md:h-[120vh]
          w-full
          overflow-hidden
          bg-zinc-950
          text-white
          flex flex-col
          justify-between
          py-24 md:py-32
          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: "url('/page-bg/bg2.png')",
        }}
      >
        {/* Dark overlay */}

        <div className="absolute inset-0 bg-zinc-950/60" />

        {/* Header */}

        <div
          className="
            flex flex-col md:flex-row
            md:items-end
            justify-between
            gap-6
            px-8
            max-w-7xl
            mx-auto
            w-full
            flex-shrink-0
            relative
            z-10
          "
        >
          <div className="max-w-xl">
            <span
              className="
                text-zinc-400
                text-[10px]
                tracking-[0.4em]
                uppercase
                block
                mb-3
              "
            >
              THE METHODOLOGY
            </span>

            <TypewriterTitle
              as="h2"
              text="Project Execution Procedure"
              className="
                text-3xl
                md:text-4xl
                font-normal
                tracking-tight
                text-white
                uppercase
              "
            />
          </div>

          {/* Live Progress Bar */}

          <div
            className="
              w-28 md:w-36
              h-1
              bg-zinc-800
              overflow-hidden
              flex-shrink-0
            "
          >
            <div
              className="
                h-full
                bg-white
                transition-all
                duration-300
                ease-out
              "
              style={{
                width: `${
                  ((activeStageIndex + 1) /
                    activeStages.length) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        {/* Slider Area */}

        <div
          className="
            relative
            w-full
            flex
            items-center
            my-auto
            z-10
          "
        >
          <div
            ref={sliderRef}
            className="
              relative
              flex
              gap-16
              px-8
              w-max
              will-change-transform
              select-none
              items-center
              py-8
              z-10
            "
          >
            {activeStages.map((stage, idx) => {
              /*
              |--------------------------------------------------------------------------
              | Convert API icon string into Lucide component
              |--------------------------------------------------------------------------
              */

              const Icon =
                iconMap[stage.icon] ?? Sparkles;

              return (
                <div
                  key={stage.num || idx}
                  className="
                    relative
                    w-[300px]
                    md:w-[340px]
                    h-[320px]
                    flex-shrink-0
                    p-8
                    flex
                    flex-col
                    justify-between
                    stage-card
                    bg-zinc-950/20
                    border
                    border-white/10
                    backdrop-blur-sm
                  "
                >
                  {/* Top Segment */}

                  <div
                    className="
                      flex
                      flex-col
                      gap-6
                      z-10
                      relative
                    "
                  >
                    <span
                      className="
                        text-sm
                        font-mono
                        text-zinc-100
                        tracking-[0.2em]
                        uppercase
                        stage-number-text
                      "
                    >
                      STAGE // {stage.num}
                    </span>

                    <div
                      className="
                        flex
                        items-start
                        justify-between
                        gap-4
                      "
                    >
                      <h3
                        className="
                          text-xl
                          font-semibold
                          text-white
                          tracking-wide
                          uppercase
                          leading-tight
                          max-w-[180px]
                        "
                      >
                        {stage.title}
                      </h3>

                      <Icon
                        className="
                          w-12
                          h-12
                          text-zinc-100
                          flex-shrink-0
                          stage-icon
                        "
                        strokeWidth={1.2}
                      />
                    </div>
                  </div>

                  {/* Bottom Segment */}

                  <p
                    className="
                      text-zinc-100
                      text-sm
                      leading-relaxed
                      normal-case
                      pr-4
                      z-10
                      relative
                    "
                  >
                    {stage.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}