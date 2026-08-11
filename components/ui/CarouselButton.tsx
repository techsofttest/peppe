"use client";

import React from "react";

interface CarouselButtonProps {
  direction: "prev" | "next";
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
}

export default function CarouselButton({
  direction,
  onClick,
  className = "",
  ariaLabel,
}: CarouselButtonProps) {
  const isNext = direction === "next";

  const icon = isNext ? (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M7 4L13 10L7 16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M13 4L7 10L13 16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel || (isNext ? "Next" : "Previous")}
      className={`group relative w-10 h-10 bg-white text-zinc-950 flex flex-shrink-0 items-center justify-center transition-colors duration-300 rounded-none overflow-hidden cursor-pointer select-none border border-white/60 shadow-md ${className}`}
    >
      {/* Default state icon */}
      <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {icon}
      </span>
      {/* Hover state icon - Blue #004AAD background with white icon */}
      <span className="absolute inset-0 flex items-center justify-center bg-[#004AAD] text-white transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0">
        {icon}
      </span>
    </button>
  );
}
