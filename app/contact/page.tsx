import { Metadata } from "next";
import React from "react";
import PageBanner from "@/components/global/PageBanner";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactMap from "@/components/contact/ContactMap";
import ContactForm from "@/components/contact/ContactForm";
interface ContactResponse {
  seo: {
    meta_title: string;
    meta_key: string;
    meta_desc: string;
  };
      page: {
    badge: string;
    title: string;
    quote: string;
    description: string;
    image: string;
  }; 
    contact: {
    address: string;
    phone: string;
    email: string;
    map: string;
  };
 
}
async function getContactData(): Promise<ContactResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseUrl}/contact`, {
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
export default async function ContactPage() {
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
        subtitle="GET IN TOUCH"
        title="Contact Us"
        bgImage="/works/living/living1.jpg"
        targetId="contact-details-section"
      />

      <main className="bg-white min-h-screen">
        {/* Section 1: Contact Details on Left, Image on Right */}
       <ContactDetails
  contact={
    data?.contact ?? {
      address: "",
      phone: "",
      email: "",
      map: "",
    }
  }
  page={
    data?.page ?? {
      badge: "",
      title: "",
      quote: "",
      description: "",
      image: "",
    }
  }
/>

        {/* Map Section (In between sections) - No shadow */}
        <ContactMap map={data?.contact?.map ?? ""} />

        {/* Section 2: Contact Form on Right, Image on Left */}
        <ContactForm />
      </main>
    </>
  );
}
