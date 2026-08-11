import type { Metadata } from "next";
import React from "react";
import PageBanner from "@/components/global/PageBanner";
import CTA from "@/components/home/CTA";
interface ContactResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
    policy: {
    title: string;
    description: string| null;
  };
  cta:{
        badge: string;
    title: string;
    description: string;
    image: string;
  }; 
}
async function getContactData(): Promise<ContactResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/policy`, {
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
export default  async function PrivacyPolicyPage() {
   let data: ContactResponse | null = null;

  try {
    data = await getContactData();
  } catch (error) {
    console.error("Error fetching contact data:", error);
  }
  return (
    <>
      <PageBanner
        subtitle="LEGAL"
        title={data?.policy.title || "Privacy Policy"}
        bgImage="/works/living/living1.jpg"
        targetId="privacy-policy-content"
      />

      <main id="privacy-policy-content" className="py-24 px-8 bg-white text-zinc-950 w-full">
        <div className="max-w-3xl mx-auto flex flex-col gap-10 normal-case">
          <section className="flex flex-col gap-4">
           <div className="
    privacy-content

    [&_h2]:text-xl
    [&_h2]:sm:text-2xl
    [&_h2]:font-bold
    [&_h2]:tracking-tight
    [&_h2]:text-[#002b6b]
    [&_h2]:uppercase
    [&_h2]:mb-4

    [&_p]:text-sm
    [&_p]:leading-relaxed
    [&_p]:text-zinc-900
    [&_p]:font-light
    [&_p]:mb-4

    [&_a]:text-[#004AAD]
    [&_a]:underline
    [&_a]:font-medium

    [&_ul]:list-disc
    [&_ul]:pl-6
    [&_ul]:mb-4

    [&_ol]:list-decimal
    [&_ol]:pl-6
    [&_ol]:mb-4

    [&_li]:text-sm
    [&_li]:leading-relaxed
    [&_li]:mb-2
  "
  dangerouslySetInnerHTML={{
    __html: data?.policy?.description ?? "",
  }}
/>
          </section>
        </div>
      </main>

      <CTA  cta={data?.cta}/>
    </>
  );
}
