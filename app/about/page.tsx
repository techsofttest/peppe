import { Metadata } from "next";
import React from "react";
import PageBanner from "@/components/global/PageBanner";
import UnmatchedSection from "../../components/about/UnmatchedSection";
import ContentSection from "../../components/about/ContentSection";
import SecondContentSection from "../../components/about/SecondContentSection";
import CTA from "@/components/home/CTA";
interface ProductResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
  announcement: {
    description: string;
    image: string;
  } ;
  refining: {
    description: string;
     image: string;
  };

  about: {
    description: string;
    image: string;
  };
  metrics:{
target: number;
suffix?: string;
  label: string;}[];
  cta:{
    badge: string;
    title: string;
    description: string;
    image: string;
  }
}
async function getSEO(): Promise<ProductResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/about`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch SEO data");
  }

  return res.json();
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getSEO();

    return {
      title: data?.seo?.meta_title ?? "Home",
      description: data?.seo?.meta_desc ?? "",
      keywords: data?.seo?.meta_key ?? "",
    };
  } catch (error) {
    return {
      title: "Home",
    };
  }
}
export default async function AboutPage() {
      let data: ProductResponse | null = null;

  try {
    data = await getSEO();
  } catch (error) {
    console.error("Error fetching homepage data:", error);
  }
    return (
        <>
            {/* Reusable Global Banner */}
            <PageBanner
                subtitle="Peppe The Carpenter"
                title="About Us"
                bgImage="/works/kitchen/kitchen2.jpg"
                targetId="story"
            />

            {/* About Page Content Sections */}
            <UnmatchedSection about={data?.about} metrics={data?.metrics || []} />
            <ContentSection announcement={data?.announcement || null} />
            <SecondContentSection  refining={data?.refining || null} />

            {/* newsletter CTA */}
            <CTA cta={data?.cta || null} />
        </>
    );
}