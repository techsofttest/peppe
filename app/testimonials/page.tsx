import { Metadata } from "next";

import TestimonyPage from "./testimony";

interface TestimonialItem {
  id: number;
  image?: string | null;
  badge: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  authorImage?: string | null;
   cta:{
    badge: string;
    title: string;
    description: string;
    image: string;
  }
}
interface ProductResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
  testimony:TestimonialItem[];
  cta: any;
}

async function getSEO(): Promise<ProductResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/testimony`, {
   next: {
      revalidate: 60,
    },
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

export default async function Home() {
   let data: ProductResponse | null = null;

  try {
    data = await getSEO();
  } catch (error) {
    console.error("Error fetching homepage data:", error);
  }
  return (
    <TestimonyPage testimony={data?.testimony || []} cta={data?.cta || null} />
  );
}