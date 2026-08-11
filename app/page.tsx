import { Metadata } from "next";

import AnnouncementBar from "@/components/global/AnnouncementBar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import CustomizedInterior from "@/components/home/CustomizedInterior";
import ProjectStages from "@/components/home/ProjectStages";
import Portfolio from "@/components/home/Portfolio";
import CTA from "@/components/home/CTA";
import FAQ from "@/components/home/FAQ";
import ProductInspiration from "@/components/home/ProductInspiration";
import Testimonials from "@/components/home/Testimonials";
import LoadingScreen from "@/components/global/LoadingScreen";

interface TestimonialItem {
  id: number;
  image?: string | null;
  badge: string | null;
  quote: string;
  author: string;
  role: string;
  rating: string;
}
interface Metric {
  label: string;
  value: number;
}
interface PointerItem {
  title: string;
  desc: string;
  x: string;
  y: string;
  linePath: string;
  tooltipStyle?: {
    left?: string;
    top?: string;
    [key: string]: string | undefined;
  };
}

interface Customized {
    title: string;
    description: string;
    image: string;
      pointers?: PointerItem[];
  };
   interface ProjectItem {
  title: string;
  slug: string;
  sub_title: string;
  image: string;
  };
interface ProductResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
  philosophy: {
    badge: string;
    title: string;
    description: string;
    image: string;
  };
  refining: {
    heading: string;
    description: string;
    image: string;
  };

  announcement: {
    title:string;
    heading: string;
    description: string;
    image: string;
  };
  customized:Customized[];
  metrics: Metric[];
  project?: ProjectItem[];
  testimony:TestimonialItem[];
  stages:{
  num: string;
  icon: string;
  desc: string;
  title: string;}[];
    cta:{
    badge: string;
    title: string;
    description: string;
    image: string;
  }
  why:{
 title: string;
  desc: string;
  num:number;}[];
}

async function getSEO(): Promise<ProductResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/pages`, {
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

export default async function Home() {
   let data: ProductResponse | null = null;

  try {
    data = await getSEO();
  } catch (error) {
    console.error("Error fetching homepage data:", error);
  }
  return (
    <div className="flex flex-col min-h-screen w-full bg-white text-zinc-950 font-sans antialiased selection:bg-zinc-900 selection:text-white">
      {/* LOADING SCREEN */}
      <LoadingScreen />

      {/* HERO SECTION */}
      <Hero />

      {/* ABOUT US SECTION */}
       <About
          metrics={data?.metrics || []}
          philosophy={data?.philosophy}
          refining={data?.refining}
        />

      {/* SERVICES & PRICING OVERVIEW */}
      <AnnouncementBar announcement={data?.announcement} />

      {/* CUSTOMIZED INTERIOR SECTION */}
      <CustomizedInterior customized={data?.customized}/>

      {/* SELECTED WORKS PORTFOLIO */}
      <Portfolio project={data?.project}/>


      {/* PROJECT STAGES */}
      <ProjectStages stages={data?.stages}/>

      {/* TESTIMONIALS SECTION */}
      <Testimonials testimony={data?.testimony ?? []}/>

      {/* PRODUCT INSPIRATIONS SLIDER */}
      <ProductInspiration />

      {/* WHY WORK WITH US? (FAQ Accordion) */}
      <FAQ faq={data?.why || []}/>

      {/* NEWSLETTER CTA SECTION */}
      <CTA cta={data?.cta || null} />

    </div>
  );
}