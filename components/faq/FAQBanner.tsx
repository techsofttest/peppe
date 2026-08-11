import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
interface ContactResponse { 
     cta:{
    badge: string;
    title: string;
    description: string;
    image: string;
  };
}
export default function FAQBanner({cta}:ContactResponse) {
  return (
    <section className="relative bg-zinc-950 text-white py-24 px-8 w-full text-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/works/living/living6.jpg"
          alt="Build Your Dream Space"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="max-w-3xl mx-auto space-y-8 relative z-10">
        <span className="text-white text-[10px] tracking-[0.6em] uppercase block font-bold">{cta.badge}</span>
        <h2 className="text-3xl md:text-5xl font-light tracking-wide uppercase leading-tight text-white">{cta.title}</h2>
        <p className="text-zinc-300 text-sm md:text-base leading-relaxed normal-case max-w-lg mx-auto font-light" dangerouslySetInnerHTML={{ __html :cta.description}}/>
        <div className="pt-4">
          <Button variant="secondary" href="/contact">
            Get a Consultation
          </Button>
        </div>
      </div>

      {/* Decorative architectural grid lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none z-10">
        <div className="w-full h-full grid grid-cols-6 grid-rows-1 border-x border-white">
          <div className="border-r border-white"></div>
          <div className="border-r border-white"></div>
          <div className="border-r border-white"></div>
          <div className="border-r border-white"></div>
          <div className="border-r border-white"></div>
        </div>
      </div>
    </section>
  );
}
