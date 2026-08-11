"use client";

import React, { useState } from "react";

interface PointerProps {
  x: string;
  y: string;
  title: string;
  desc: string;
  category?: string;
  linePath?: string;
  tooltipStyle?: React.CSSProperties;
  tooltipDir?: "left" | "right" | "top";
}

export default function Pointer({
  x,
  y,
  title,
  desc,
  category,
  linePath,
  tooltipStyle,
  tooltipDir,
}: PointerProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Compute tooltip position if tooltipDir is provided
  const computedStyle: React.CSSProperties = (() => {
    if (tooltipStyle) return tooltipStyle;
    if (tooltipDir === "right") return { left: "32px", top: "-50px" };
    if (tooltipDir === "left") return { right: "32px", top: "-50px" };
    if (tooltipDir === "top") return { left: "-88px", bottom: "36px" };
    return { left: "32px", top: "-50px" };
  })();

  return (
    <div
      className="absolute"
      style={{ left: x, top: y }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Plus Icon Dot with Pulsing Ring */}
      <div className="relative w-8 h-8 -ml-4 -mt-4 flex items-center justify-center cursor-pointer group">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
        <div
          className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center border border-white shadow-lg transition-all duration-300 ${
            isHovered ? "bg-white text-zinc-950 scale-110" : "bg-white/90 text-zinc-900 scale-100"
          }`}
        >
          <svg
            viewBox="0 0 14 14"
            className={`w-3 h-3 transition-transform duration-300 ${
              isHovered ? "rotate-90 text-zinc-950" : "text-zinc-900"
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M7 2v10M2 7h10" />
          </svg>
        </div>
      </div>

      {/* SVG Path Connector */}
      {isHovered && linePath && (
        <svg
          className="absolute pointer-events-none z-10"
          style={{
            left: 0,
            top: 0,
            width: "300px",
            height: "300px",
            overflow: "visible",
          }}
        >
          <path
            d={linePath}
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
        </svg>
      )}

      {/* Skewed Tooltip Card (Filled White, Without Left Border) */}
      <div
        className={`absolute bg-white text-zinc-950 p-4 w-48 shadow-2xl transition-all duration-300 z-30 skew-x-[-12deg] ${
          isHovered
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible translate-y-1 pointer-events-none"
        }`}
        style={computedStyle}
      >
        <div className="skew-x-[12deg]">
          {category && (
            <span className="text-[9px] font-bold tracking-[0.25em] text-zinc-900 uppercase block mb-0.5">
              {category}
            </span>
          )}
          <h4 className="text-[10px] font-bold tracking-widest text-zinc-900 uppercase mb-0.5">
            {title}
          </h4>
          <p className="text-[10px] text-zinc-950 leading-normal normal-case">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}
