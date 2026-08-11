import React from "react";
import PageBanner from "@/components/global/PageBanner";
import FAQAccordion from "@/components/faq/FAQAccordion";
import FAQBanner from "@/components/faq/FAQBanner";
import type { Metadata } from "next";

interface ContactResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
    faq: {
    title: string;
    desc: string;
  }[]; 
     cta:{
    badge: string;
    title: string;
    description: string;
    image: string;
  };
}
async function getContactData(): Promise<ContactResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/faq`, {
  next: {
      revalidate: 60,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch contact data");
  }

  return res.json();
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getContactData();

    return {
      title: data?.seo?.meta_title ?? "Contact Us",
      description: data?.seo?.meta_desc ?? "",
      keywords: data?.seo?.meta_key ?? "",
    };
  } catch (error) {
    return {
      title: "Contact Us",
    };
  }
}
// export const metadata: Metadata = {
//   title: "Frequently Asked Questions | Peppe The Carpenter",
//   description: "Get answers about custom woodworking, material selections, teak verification, pricing, and timelines for projects in Kerala.",
// };

export default async function FAQPage() {
    let data: ContactResponse | null = null;

  try {
    data = await getContactData();
  } catch (error) {
    console.error("Error fetching contact data:", error);
  }
  return (
    <>
      {/* Page Banner */}
      <PageBanner
        subtitle="HAVE QUESTIONS?"
        title="Frequently Asked"
        bgImage="/works/living/living5.jpg"
        targetId="faq-accordion-section"
      />

      <main id="faq-accordion-section" className="bg-white min-h-screen">
        {/* Accordion List */}
        <FAQAccordion items={data?.faq ?? [] } />

        {/* Call to Action Banner Below FAQ Section */}
        <FAQBanner cta={data?.cta ?? { badge: "", title: "", description: "", image:""}} />
      </main>
    </>
  );
}
