"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import TypewriterTitle from "@/components/ui/TypewriterTitle";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STAMP_IMAGES = [
  "/works/kitchen/kitchen1.jpg",
  "/works/kitchen/kitchen2.jpg",
  "/works/living/living1.jpg",
  "/works/living/living2.jpg",
  "/works/bed-room/bed-room1.jpg",
  "/works/bed-room/bed-room11.jpg",
  "/works/wash/wash1.jpg",
  "/works/wash/wash2.jpg",
];

const MAX_STAMPS = 7;
const SPAWN_DIST = 90;
const BASE_W = 120;
const BASE_H = 80;
const TAIL_SHRINK = 0.5;
const TAIL_OPACITY = 0.18;
const HEAD_OPACITY = 0.85;

interface Stamp {
  id: number;
  x: number;
  y: number;
  img: string;
  rotation: number;
}

function useStamps(
  active: boolean,
  formRef: React.RefObject<HTMLDivElement | null>
) {
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const counterRef = useRef(0);
  const lastPosRef = useRef({ x: -999, y: -999 });
  const imgIndexRef = useRef(0);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!active) return;
      const { clientX: x, clientY: y } = e;

      if (formRef.current) {
        const fr = formRef.current.getBoundingClientRect();
        const PADDING = 24;
        if (
          x >= fr.left - PADDING &&
          x <= fr.right + PADDING &&
          y >= fr.top - PADDING &&
          y <= fr.bottom + PADDING
        ) return;
      }

      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      if (Math.sqrt(dx * dx + dy * dy) < SPAWN_DIST) return;

      lastPosRef.current = { x, y };
      const id = ++counterRef.current;
      const img = STAMP_IMAGES[imgIndexRef.current % STAMP_IMAGES.length];
      imgIndexRef.current++;

      const rotation = (Math.random() - 0.5) * 22;

      setStamps((prev) => {
        const next = [...prev, { id, x, y, img, rotation }];
        return next.length > MAX_STAMPS ? next.slice(next.length - MAX_STAMPS) : next;
      });
    },
    [active, formRef]
  );

  const clearStamps = useCallback(() => setStamps([]), []);

  return { stamps, onMouseMove, clearStamps };
}

function Stamp({
  stamp,
  index,
  total,
  sectionRef,
}: {
  stamp: Stamp;
  index: number;
  total: number;
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const rect = sectionRef.current?.getBoundingClientRect();
  const left = rect ? stamp.x - rect.left : stamp.x;
  const top = rect ? stamp.y - rect.top : stamp.y;

  const t = total > 1 ? index / (total - 1) : 1;
  const w = BASE_W * (TAIL_SHRINK + (1 - TAIL_SHRINK) * t);
  const h = BASE_H * (TAIL_SHRINK + (1 - TAIL_SHRINK) * t);
  const opacity = TAIL_OPACITY + (HEAD_OPACITY - TAIL_OPACITY) * t;

  return (
    <div
      className="pointer-events-none absolute overflow-hidden transition-all duration-300 ease-out"
      style={{
        left,
        top,
        width: w,
        height: h,
        opacity,
        transform: `translate(-50%, -50%) rotate(${stamp.rotation}deg)`,
        boxShadow: `0 4px 20px rgba(0,0,0,${0.1 + 0.15 * t})`,
        animation: "stampIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        zIndex: 10 + index,
        //@ts-ignore
        "--r": `${stamp.rotation}deg`,
      }}
    >
      <Image
        src={stamp.img}
        alt=""
        fill
        sizes={`${Math.round(w)}px`}
        className="object-cover"
        draggable={false}
      />
    </div>
  );
}

export default function CTA({ cta }: { cta: any }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [hovered, setHovered] = useState(false);
  
  // API Submission States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const { stamps, onMouseMove, clearStamps } = useStamps(hovered, formRef);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      // Replace API_URL with your Laravel domain or relative route
      const response = await fetch(`${API_URL}/cta`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatusMessage({ type: 'success', text: 'Thank you! Your message has been sent.' });
        setFormData({ name: "", email: "", subject: "", message: "" });
        setConsent(false);
      } else {
        setStatusMessage({ 
          type: 'error', 
          text: data.message || 'Something went wrong. Please try again.' 
        });
      }
    } catch (error) {
      setStatusMessage({ 
        type: 'error', 
        text: 'Network error. Please verify your connection and try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (bgRef.current) {
      gsap.fromTo(
        bgRef.current,
        {
          yPercent: -12,
          rotationX: -4,
          z: -30,
          transformPerspective: 1000
        },
        {
          yPercent: 12,
          rotationX: 4,
          z: 15,
          ease: "none",
          scrollTrigger: {
            trigger: bgRef.current.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <>
      <style>{`
        @keyframes stampIn {
          0%   { opacity: 0; transform: translate(-50%, -55%) rotate(var(--r, 0deg)) scale(0.65); }
          60%  { opacity: 1; transform: translate(-50%, -50%) rotate(var(--r, 0deg)) scale(1.03); }
          100% { opacity: 1; transform: translate(-50%, -50%) rotate(var(--r, 0deg)) scale(1); }
        }
      `}</style>
      <section
        ref={sectionRef}
        className="relative w-full overflow-hidden bg-[#030914]"
        style={{ minHeight: "100vh" }}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); clearStamps(); }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div ref={bgRef} className="absolute inset-0 scale-[1.4]">
            <Image
              src="/cta/room-interior.png"
              alt="Interior background"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#004AAD]/85 via-[#004AAD]/40 to-transparent z-10" />
        </div>

        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {stamps.map((s, i) => (
            <Stamp
              key={s.id}
              stamp={s}
              index={i}
              total={stamps.length}
              sectionRef={sectionRef}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start w-full max-w-7xl mx-auto px-8 md:px-12 py-16 gap-12 lg:gap-16">
          <div className="flex flex-col items-start text-left max-w-xl">
            <span className="text-zinc-100 text-sm tracking-[0.4em] uppercase block mb-4">{cta?.badge}</span>
            <TypewriterTitle
              as="h2"
              text={cta?.title || "Start your custom interior project with us."}
              className="text-3xl md:text-5xl font-normal tracking-wide text-white mb-6 normal-case leading-tight"
            />
            <div className="text-zinc-200 text-sm leading-relaxed max-w-md font-normal normal-case" dangerouslySetInnerHTML={{ __html: cta?.description || "" }} />
          </div>

          <div ref={formRef} className="max-w-[480px] w-full text-left flex flex-col items-start flex-shrink-0">
            <form
              className="w-full flex flex-col items-start gap-4 text-left"
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Full name *"
                required
                disabled={isSubmitting}
                className="w-full border border-white bg-transparent backdrop-blur-md px-4 py-3 text-sm tracking-wider font-medium placeholder-white/70 text-white focus:outline-none focus:bg-black/20 transition-colors rounded-none disabled:opacity-50"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="name@email.com *"
                required
                disabled={isSubmitting}
                className="w-full border border-white bg-transparent backdrop-blur-md px-4 py-3 text-sm tracking-wider font-medium placeholder-white/70 text-white focus:outline-none focus:bg-black/20 transition-colors rounded-none disabled:opacity-50"
              />

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Subject *"
                required
                disabled={isSubmitting}
                className="w-full border border-white bg-transparent backdrop-blur-md px-4 py-3 text-sm tracking-wider font-medium placeholder-white/70 text-white focus:outline-none focus:bg-black/20 transition-colors rounded-none disabled:opacity-50"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your project/space *"
                rows={4}
                required
                disabled={isSubmitting}
                className="w-full border border-white bg-transparent backdrop-blur-md px-4 py-3 text-sm tracking-wider font-medium placeholder-white/70 text-white focus:outline-none focus:bg-black/20 transition-colors rounded-none resize-none disabled:opacity-50"
              />

              <div className="flex items-start gap-3 mt-2 text-sm text-white leading-relaxed">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  disabled={isSubmitting}
                  className="w-3.5 h-3.5 mt-0.5 accent-white cursor-pointer flex-shrink-0"
                />
                <p className="normal-case">
                  By submitting this form, you consent to let Peppe The Carpenter contact you about interior design options. Read our{" "}
                  <a href="/book-consultation" className="underline hover:text-white transition-colors">
                    consent agreement
                  </a>
                  .
                </p>
              </div>

              {statusMessage && (
                <div
                  className={`w-full p-3 text-sm font-medium text-center ${
                    statusMessage.type === 'success' 
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40' 
                      : 'bg-rose-500/20 text-rose-200 border border-rose-500/40'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <div className="w-full flex justify-start mt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !consent}
                  className="px-14 py-4 group relative w-full h-12 overflow-hidden border border-white bg-white text-zinc-900 font-semibold tracking-wider text-xs uppercase transition-all duration-300 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {/* Hover fill slide effect */}
                  <span className="absolute inset-0 bg-[#004AAD] translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0" />
                  <span className="relative z-10 flex items-center justify-center h-full">
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}