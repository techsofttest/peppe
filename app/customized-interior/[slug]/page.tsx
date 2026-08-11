import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageBanner from "@/components/global/PageBanner";
import CTA from "@/components/home/CTA";
import type { Metadata } from "next";

// --- API Data Types ---
interface CustomDesignData {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
  custimized: {
    title: string;
    description: string;
    image: string | null;
    slug: string;
  };
  cta: {
    badge: string;
    title: string;
    description: string;
    image: string | null;
  };
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

// --- Helper Fetch Function ---
async function fetchCustomData(slug: string): Promise<CustomDesignData | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/custom/${slug}`, {
      next: { revalidate: 60 }, // Cache and revalidate every 60 seconds
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Error fetching custom design data:", error);
    return null;
  }
}

// --- Dynamic Metadata Generation ---
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchCustomData(slug);

  if (!data) return {};

  return {
    title: data.seo.meta_title || `${data.custimized.title} | Lekshmi Furniture Mart`,
    description: data.seo.meta_desc || data.custimized.description,
    keywords: data.seo.meta_key,
  };
}

// --- Page Component ---
export default async function CustomDesignDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await fetchCustomData(slug);

  if (!data || !data.custimized) {
    notFound();
  }

  const { custimized, cta } = data;
  return (
    <>
      {/* Dynamic Page Banner */}
      <PageBanner
        subtitle="CUSTOM DESIGN"
        title={custimized.title}
        bgImage={custimized.image || "/images/default-banner.jpg"}
        targetId="custom-details-content"
      />

      <main id="custom-details-content" className="bg-white min-h-screen">
        {/* Editorial / Description Section */}
        <section className="pt-24 pb-16 px-6 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-[42px] font-light leading-tight tracking-tight text-zinc-950 mb-8 normal-case">
              {custimized.title} Specialist Care
            </h1>

            {/* Description Rendered directly or via HTML if formatted */}
            <div
      className="
        privacy-content

        /* Paragraphs */
        [&_p]:text-sm
        [&_p]:md:text-base
        [&_p]:leading-[1.85]
        [&_p]:text-zinc-800
        [&_p]:font-light
        [&_p]:normal-case
        [&_p]:mb-6

        /* Headings */
        [&_h2]:text-xl
        [&_h2]:md:text-2xl
        [&_h2]:font-normal
        [&_h2]:text-zinc-950
        [&_h2]:pt-6
        [&_h2]:mb-4
        [&_h2]:uppercase
        [&_h2]:tracking-wider

        [&_h3]:text-xl
        [&_h3]:md:text-2xl
        [&_h3]:font-normal
        [&_h3]:text-zinc-950
        [&_h3]:mt-10
        [&_h3]:mb-4

        [&_h4]:text-lg
        [&_h4]:font-semibold
        [&_h4]:text-zinc-950
        [&_h4]:mt-8
        [&_h4]:mb-3

        /* Strong / emphasis */
        [&_strong]:font-semibold
        [&_strong]:text-zinc-950

        [&_em]:italic

        /* Links */
        [&_a]:text-[#002b6b]
        [&_a]:underline
        [&_a]:underline-offset-4
        [&_a]:transition-colors
        [&_a]:duration-200
        [&_a]:hover:text-zinc-950

        /* Lists */
        [&_ul]:list-disc
        [&_ul]:pl-6
        [&_ul]:mb-6
        [&_ul]:space-y-2

        [&_ol]:list-decimal
        [&_ol]:pl-6
        [&_ol]:mb-6
        [&_ol]:space-y-2

        [&_li]:pl-1
        [&_li]:text-sm
        [&_li]:md:text-base
        [&_li]:leading-relaxed
        [&_li]:text-zinc-800

        /* Images */
        [&_img]:rounded-xl
        [&_img]:w-full
        [&_img]:h-auto
        [&_img]:my-8

        /* Blockquotes */
        [&_blockquote]:text-base
        [&_blockquote]:md:text-lg
        [&_blockquote]:font-normal
        [&_blockquote]:leading-relaxed
        [&_blockquote]:text-zinc-800
        [&_blockquote]:normal-case
        [&_blockquote]:border-l-2
        [&_blockquote]:border-zinc-950
        [&_blockquote]:pl-5
        [&_blockquote]:my-8
      "
      dangerouslySetInnerHTML={{
        __html: custimized.description || "",
      }}
    />
          </div>
        </section>
 
{/* <div className="max-w-7xl mx-auto border-t border-zinc-200 px-8" />

        <section className="py-24 px-8 w-full select-none">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3 font-bold">
                CRAFT GALLERY
              </span>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-950 uppercase">
                Featured fit-outs
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-8 md:gap-12">
              {item.products.map((product, idx) => (
                <div key={idx} className="flex flex-col bg-transparent group">
                  <div className="relative aspect-[16/10] w-full overflow-hidden mb-4 sm:mb-6 bg-zinc-100 border border-zinc-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="text-sm sm:text-lg md:text-xl font-normal leading-snug text-zinc-950 mb-1 sm:mb-2 normal-case">
                    {product.title}
                  </h3>
                  <p className="text-zinc-950 text-[10px] sm:text-xs md:text-sm leading-relaxed font-light normal-case">
                    {product.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

      </main>

      {/* Dynamic CTA Section Passed to CTA Component */}
      <CTA cta={cta}/>
    </>
  );
}