"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";


interface FAQAccordionProps {
  items:{
    title: string;
   desc: string;
}[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-8 bg-white w-full select-none">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3 font-bold">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-950 uppercase">
            Have Questions? We Have Answers
          </h2>
        </div>

        <div className="space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-zinc-200 bg-transparent transition-colors duration-200"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left gap-4 text-zinc-950 font-medium hover:text-[#002b6b] transition-colors focus:outline-none normal-case cursor-pointer"
                >
                  <span className="text-sm md:text-base tracking-wide font-normal">
                    {item.title || ''}
                  </span>
                  <span className="shrink-0 text-zinc-950">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[500px] border-t border-zinc-100" : "max-h-0"
                  }`}
                >
                  <p className="p-6 text-zinc-800 text-sm md:text-[15px] leading-relaxed normal-case font-light">
                    {item.desc || ''}
                  </p> 
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
