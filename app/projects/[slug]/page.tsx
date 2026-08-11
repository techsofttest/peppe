"use client";

import React, { useEffect, useRef, use } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "@/components/projects/ProjectCard";
import CTA from "@/components/home/CTA";
interface Project {
  title: string;
  subtitle: string;
  desc: string;
  bannerImg: string | null;
  images: string[];
  detailsList: string[];
  slug: string;
}

interface CTAData {
  badge: string;
  title: string;
  description: string;
  image: string | null;
}

interface OtherProject {
   title: string;
      image: string;
      sub_title:string;
      num: number;
      img1: string;
      img2: string;
      slug:string;
}

interface ProjectResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
  project: Project;
  otherProjects: OtherProject[];
  cta: CTAData;
}

export default function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const [data, setData] = React.useState<ProjectResponse | null>(null);
  const [loading, setLoading] = React.useState(true);

  const project = data?.project;
  const otherProjects = data?.otherProjects ?? [];
  const cta = data?.cta;
useEffect(() => {
  const fetchProject = async () => {
    try {
      setLoading(true);

      const baseUrl = process.env.NEXT_PUBLIC_API_URL;

      const res = await fetch(
        `${baseUrl}/project/${slug}`,
        {
         next: {
      revalidate: 60,
    },
        }
      );

      if (!res.ok) {
        throw new Error("Project not found");
      }

      const result: ProjectResponse = await res.json();

      setData(result);
    } catch (error) {
      console.error("Failed to fetch project:", error);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  fetchProject();
}, [slug]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const stickyWrapperRef = useRef<HTMLDivElement>(null);

  // Array of panel refs
  const panelsRef = useRef<HTMLDivElement[]>([]);
  const imagesRef = useRef<HTMLDivElement[]>([]);

 useEffect(() => {
  if (!project) return;

  const isLargeScreen = window.innerWidth >= 1024;

  if (!isLargeScreen) return;

  gsap.registerPlugin(ScrollTrigger);

  const totalPanels = project.images.length;

  if (totalPanels <= 1) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: scrollContainerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  for (let i = 0; i < totalPanels - 1; i++) {
    const panel = panelsRef.current[i];
    const img = imagesRef.current[i];

    if (panel && img) {
      tl.to(
        panel,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          ease: "none",
        },
        i
      ).to(
        img,
        {
          yPercent: 8,
          ease: "none",
        },
        i
      );
    }
  }

  return () => {
    tl.kill();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}, [project]);

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white text-zinc-900 pt-24">
        <div className="text-center">
          <h1 className="text-2xl font-light uppercase tracking-widest mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-sm font-bold tracking-widest text-[#004AAD] uppercase underline">
            Back to portfolio
          </Link>
        </div>
      </main>
    );
  }

  const scrollContainerHeight = `${project.images.length * 100}vh`;

  return (
    <>
      {/* Banner Section */}
      <section className="relative h-[60vh] md:h-screen min-h-[350px] md:min-h-[600px] flex flex-col justify-end items-center pb-12 md:pb-24 px-4 sm:px-8 text-white select-none">
        <div className="fixed inset-0 h-full w-full -z-10">
          <Image
            src={project.bannerImg || ''}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/85" />
        </div>

        {/* Content (Styled to match the uploaded image) */}
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 md:px-8 mb-8 md:mb-16">
          <span className="text-white text-[12px] md:text-[14px] tracking-[0.5em] block mb-6 md:mb-8 font-semibold normal-case">
            {project.subtitle}
          </span>
          <h1 className="text-lg sm:text-2xl md:text-4xl lg:text-[40px] font-extralight tracking-wide leading-relaxed text-white max-w-4xl mx-auto leading-snug normal-case">
            {project.title} &mdash; {project.desc}
          </h1>
        </div>

        {/* Minimal Scroll Indicator Arrow (matching uploaded image) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <svg className="w-5 h-5 text-white/90 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 13l-7 7-7-7M12 4v16" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      {/* Target gallery anchor */}
      <div id="gallery-anchor" />

      {/* Mobile/Tablet Reveal Gallery Variant (Static list of images on marble background) */}
      <div className="block lg:hidden w-full relative py-12 px-4 select-none">
        {/* Background Marble Textured Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/page-bg/closeup-marble-textured.jpg"
            alt="Background texture"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-6">
          {project.images.map((image, index) => (
            <div key={image} className="relative w-full">
              <Image
                src={image}
                alt={`${project.title} gallery image ${index + 1}`}
                width={1200}
                height={900}
                sizes="100vw"
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Reveal Gallery Variant (Sticky reveal stack) */}
      <div
        ref={scrollContainerRef}
        style={{ height: scrollContainerHeight }}
        className="hidden lg:block relative w-full"
      >
        <div
          ref={stickyWrapperRef}
          className="sticky top-0 h-screen w-full overflow-hidden"
        >
          {project.images.map((image, index) => {
            const zIndex = project.images.length - index;

            return (
              <div
                key={image}
                ref={(el) => {
                  if (el) panelsRef.current[index] = el;
                }}
                style={{ zIndex }}
                className="absolute inset-0 w-full h-full [clip-path:inset(0_0_0_0)] overflow-hidden flex items-center justify-center px-4 md:px-16 lg:px-24"
              >
                {/* Background Marble Textured Image */}
                <div className="absolute inset-0 -z-10">
                  <Image
                    src="/page-bg/closeup-marble-textured.jpg"
                    alt="Background texture"
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>

                <div className="relative w-full h-screen max-w-5xl overflow-hidden">
                  <div
                    ref={(el) => {
                      if (el) imagesRef.current[index] = el;
                    }}
                    className="absolute inset-x-0 -top-[10%] h-[120%] w-full will-change-transform"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} gallery image ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 80vw"
                      className="object-contain"
                      priority={index === 0}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Details Spec Sheet */}
      <section className="bg-white py-24 md:py-36 border-t border-zinc-100 select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center flex flex-col items-center gap-10">
          <h2 className="text-[11px] md:text-sm font-bold tracking-[0.4em] uppercase text-zinc-900">
            THE {project.title.toUpperCase()} DETAILS
          </h2>

          <div className="w-full max-w-2xl mx-auto flex flex-col gap-0 border-t border-zinc-200 mt-4">
            {project.detailsList.map((detail, index) => {
              const parts = detail.split(": ");
              const key = parts[0];
              const val = parts.slice(1).join(": "); // handle multiple colons safely

              return (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:py-5 border-b border-zinc-100 gap-1.5 sm:gap-2 text-left w-full"
                >
                  <span className="text-[10px] md:text-[11px] font-bold tracking-[0.2em] text-[#002b6b] uppercase">
                    {key}
                  </span>
                  <span className="text-[11px] md:text-[12px] font-medium tracking-[0.1em] text-zinc-950 uppercase sm:text-right text-left max-w-xs sm:max-w-md md:max-w-lg">
                    {val}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Projects Section */}
      <section className="bg-zinc-50 py-24 md:py-32 px-4 sm:px-8 border-t border-zinc-100 select-none">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3">
              EXPLORE MORE
            </span>
            <h2 className="text-3xl md:text-4xl font-normal tracking-tight text-[#002b6b] uppercase">
              Other Projects
            </h2>
            <div className="w-12 h-0.5 bg-[#002b6b] mt-4 mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 md:gap-10 items-start">
            {otherProjects
              .filter((p) => p.slug !== slug)
              .map((otherProj, idx) => (
                <ProjectCard key={otherProj.num} project={otherProj} isAlternative={idx % 2 !== 0} />
              ))}
          </div>
        </div>
      </section>

      {/* newsletter CTA */}
      <CTA cta={data?.cta} />
    </>
  );
}
