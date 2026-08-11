import { Metadata } from "next";
import React from "react";
import HowWeWorkSlider from "@/components/how-we-work/HowWeWorkSlider";
import CTA from "@/components/home/CTA";


interface ServiceItem {
 num: string;
  title: string;
  desc: string;
  img: string;
}

interface CTAData {
  badge: string;
  title: string;
  description: string;
  image: string;
}

interface ServiceResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
  service: ServiceItem[];
  cta?: CTAData;
}

async function getServiceData(): Promise<ServiceResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/service`, {
   next: {
      revalidate: 60,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch service data");
  }

  return res.json();
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getServiceData();

    return {
      title: data?.seo?.meta_title ?? "Services",
      description: data?.seo?.meta_desc ?? "",
      keywords: data?.seo?.meta_key ?? "",
    };
  } catch (error) {
    return {
      title: "Services",
    };
  }
}


export default async function HowWeWorkPage() {
    let data: ServiceResponse | null = null;

  try {
    data = await getServiceData();
  } catch (error) {
    console.error("Error fetching service data:", error);
  }
  return (
    <>
      {/* Horizontal / Vertical Slider Coordinator */}
      <HowWeWorkSlider stages={data?.service ?? []} />

      {/* newsletter CTA */}
      <CTA  cta={data?.cta} />
    </>
  );
}
