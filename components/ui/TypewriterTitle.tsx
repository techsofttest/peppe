"use client";

import React, { useEffect, useRef, useState } from "react";

interface TypewriterTitleProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  speed?: number;
}

export default function TypewriterTitle({
  text,
  as: Component = "h2",
  className = "",
  speed = 40,
}: TypewriterTitleProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [hasTriggered, setHasTriggered] = useState(false);
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayedText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [hasTriggered, text, speed]);

  return (
    <Component ref={containerRef} className={`${className} inline-block`}>
      {displayedText}
      {displayedText.length < text.length && (
        <span className="inline-block w-[2px] h-[0.8em] bg-current ml-1 animate-pulse align-middle" />
      )}
    </Component>
  );
}
