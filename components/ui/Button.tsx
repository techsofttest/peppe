import React from "react";
import Link from "next/link";

interface ButtonProps {
  href?: string;
  variant?: "primary" | "secondary" | "tertiary";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  onClick
}: ButtonProps) {
  const baseStyles = "group relative text-[10px] font-bold tracking-widest uppercase px-6 py-3.5 transition-colors duration-300 rounded-none inline-block text-center select-none cursor-pointer overflow-hidden whitespace-nowrap";

  const variants = {
    primary: "bg-[#004AAD] text-white",
    secondary: "bg-white text-zinc-950",
    tertiary: "bg-transparent text-zinc-950"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  // The secondary (white) button keeps its original hover effect.
  // The primary and tertiary buttons get the new black hover effect.
  const hoverBgClass = variant === 'secondary' ? 'bg-[#004AAD]' : 'bg-black';

  const content = (
    <>
      {/* Default state text */}
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-[110%]">
        {children}
      </span>
      {/* Hover state text - different for secondary variant */}
      {variant === 'secondary' ? (
        <span className="absolute inset-0 flex items-center justify-center bg-[#004AAD] text-white transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0">
          {children}
        </span>
      ) : (
        <span className="absolute inset-0 flex items-center justify-center bg-black text-white transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0">
          {children}
        </span>
      )}
    </>
  );

  const simpleContent = (
    <>
      {/* Default state text */}
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-[110%]">
        {children}
      </span>
      {/* Hover state text */}
      <span className={`absolute inset-0 flex items-center justify-center ${hoverBgClass} text-white transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0`}>
        {children}
      </span>
    </>
  );

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={combinedClassName}>
          {simpleContent}
        </Link>
      );
    }
    return (
      <a href={href} className={combinedClassName}>
        {simpleContent}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {simpleContent}
    </button>
  );
}
