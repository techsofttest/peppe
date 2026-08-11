import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Ensure this matches your actual filename (often globals.css)
import Footer from "@/components/global/Footer";
import Header from "@/components/global/Header";
import { ConsultationModalProvider } from "@/components/global/ConsultationModal";
import ContactFloatingIsland from "@/components/global/ContactFloatingIsland";
import { Contact } from "lucide-react";

// Using Inter for a clean, structural, Swiss-design aesthetic
const primarySans = Inter({
  variable: "--font-primary-sans",
  subsets: ["latin"],
  display: 'swap',
});
interface ProductResponse {
  service: {
    title: string;
    num: string;
  }[];
  contact: {
    address: string;
    phone: string;
    email: string;
    instagram: string;
    facebook: string;
    youtube: string;
    whatsapp: string;
  };
  why:{
 title: string;
  desc: string;
  icon:string;}[];
}

export const metadata: Metadata = {
  title: "Peppe The Carpenter | Custom Interior Design",
  description: "Specialists in custom residential and commercial fit-outs in Cochin. Est. 2017.", //[cite: 1]
};
async function getSEO(): Promise<ProductResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

    const res = await fetch(`${baseUrl}/layout`, {
    next: {
      revalidate: 60,
    },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch SEO data");
  }

  return res.json();
}
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    let data: ProductResponse | null = null;

  try {
    data = await getSEO();
  } catch (error) {
    console.error("Error fetching homepage data:", error);
  }
  return (
    <html
      lang="en"
      className={`${primarySans.variable} h-full antialiased selection:bg-accent selection:text-white`}
    >
      <body className="font-sans min-h-full flex flex-col uppercase tracking-wide">
        <ConsultationModalProvider>
          {/* HEADER NAV */}
          <Header />
          {children}
          {/* FLOATING CONTACT ISLAND */}
          <ContactFloatingIsland  whatsapp={data?.contact.whatsapp || ""}/>
          {/* FOOTER */}
          <Footer contact={data?.contact} service={data?.service ?? []}  why={data?.why ??[]}/>
        </ConsultationModalProvider>
      </body>
    </html>
  );
}