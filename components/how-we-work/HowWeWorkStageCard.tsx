"use client";

import React from "react";
import Image from "next/image";

interface StageData {
  num: string;
  title: string;
  desc: string;
  img: string;
}

interface HowWeWorkStageCardProps {
  stage: StageData;
  isMobile: boolean;
}

export default function HowWeWorkStageCard({ stage, isMobile }: HowWeWorkStageCardProps) {
  return (
    <div
      className={
        isMobile
          ? "w-full flex flex-col gap-6"
          : "horizontal-slide w-screen h-screen flex-shrink-0 flex items-end justify-center bg-white px-8 md:px-16 lg:px-24 pb-0"
      }
    >
      <div
        className={
          isMobile
            ? "flex flex-col gap-4 w-full"
            : "max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-16 lg:gap-24 items-end"
        }
      >

        {/* Left Column: Stage Label + Image below it */}
        <div className="flex flex-col items-start w-full self-end pb-0">
          <span className="text-zinc-900 text-[11px] font-bold tracking-[0.4em] uppercase block mb-3">
            STAGE // {stage.num}
          </span>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 shadow-sm">
            <Image
              src={stage.img}
              alt={stage.title}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-bottom"
            />
          </div>
        </div>

        {/* Right Column: Title + Description */}
        <div
          className={
            isMobile
              ? "text-left flex flex-col items-start w-full"
              : "text-left flex flex-col items-start max-w-xl self-start pt-24 lg:pt-32 pb-16"
          }
        >
          <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-[#004AAD] mb-4 lg:mb-6 leading-tight normal-case">
            {stage.title}
          </h3>
          <div className="text-zinc-900 text-sm md:text-lg lg:text-[20px] leading-relaxed normal-case" dangerouslySetInnerHTML={{ __html: stage.desc }} />
        </div>

      </div>
    </div>
  );
}
