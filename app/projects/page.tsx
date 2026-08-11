import { Metadata } from "next";
import React from "react";
import PageBanner from "@/components/global/PageBanner";
import ProjectCard from "../../components/projects/ProjectCard";
import CTA from "@/components/home/CTA";
interface ProjectItem {
      title: string;
      image: string;
      sub_title:string;
      num: number;
      img1: string;
      img2: string;
      slug:string;
  };
interface ProductResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
  project?: ProjectItem[];
    cta:{
    badge: string;
    title: string;
    description: string;
    image: string;
  }
}

async function getSEO(): Promise<ProductResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/project`, {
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


export default async function ProjectsPage() {
    let data: ProductResponse | null = null;

  try {
    data = await getSEO();
  } catch (error) {
    console.error("Error fetching homepage data:", error);
  }
  return (
    <>
      {/* Reusable Global Page Banner */}
      <PageBanner
        subtitle="Portfolio"
        title="Selected Projects"
        bgImage="/projects/mr-anand-vyttila-cochin/more_120232103 1.jpg"
        targetId="portfolio-grid"
      />

      {/* Main Listing Section */}
      <main id="portfolio-grid" className="py-24 md:py-32 px-8 bg-white w-full">
        <div className="max-w-7xl mx-auto">
          {/* Card Design Grid - items-start enables staggered visual flow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 items-start">
            {data?.project?.map((project, idx) => (
              <ProjectCard key={project.num} project={project} isAlternative={idx % 2 !== 0} />
            ))}
          </div>
        </div>
      </main>

      {/* CTA Section */}
      <CTA cta={data?.cta} />
    </>
  );
}
