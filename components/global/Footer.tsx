"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Globe, ShoppingCart, Headset, ArrowUpRight, LucideIcon } from "lucide-react";

// Icon mapping dictionary to resolve icon strings dynamically
const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  ShoppingCart,
  Headset,
};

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
  } | undefined;
  why: {
    title: string;
    desc: string;
    icon: string;
  }[];
}

export default function Footer({ contact, service, why }: ProductResponse) {
  return (
    <footer id="contact" className="w-full flex flex-col bg-gradient-to-b from-[#030914] to-[#004AAD] text-white pt-18 md:pt-24 pb-8 md:pb-12 px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">

        {/* Brand Value Guarantees Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-b border-white/10 pb-16">
          {why?.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || Globe;
            return (
              <div key={idx} className="flex flex-col items-center gap-3 px-4">
                <IconComponent className="w-9 h-9 stroke-[1.5] text-white mb-1" />
                <h3 className="text-lg font-normal text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-white leading-relaxed max-w-xs normal-case">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* Column 1: Logo & Social Media */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
            <Link href="/" className="block w-44 h-16 mx-auto md:mx-0">
              <div className="relative w-full h-full">
                <Image
                  src="/logo/logo2.png"
                  alt="Peppe The Carpenter"
                  fill
                  sizes="(max-width: 768px) 176px, 176px"
                  className="object-contain object-center md:object-left filter brightness-0 invert"
                  priority
                />
              </div>
            </Link>

            <div className="flex flex-col items-center md:items-start gap-4">
              <h4 className="text-sm font-bold tracking-[0.2em] text-white uppercase border-b border-white/10 pb-2 w-full md:w-auto">
                Follow Us
              </h4>
              <p className="text-sm text-white leading-relaxed font-normal normal-case">
                Follow our latest Kerala interior projects, joinery process, and design inspirations on social media.
              </p>

              {/* Social Media Icons */}
              <div className="flex items-center justify-center md:justify-start gap-3 pt-2">
                <a
                  href={contact?.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white hover:text-[#004AAD] hover:bg-white hover:border-white transition-all bg-white/5 shadow-xs"
                >
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href={contact?.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white hover:text-[#004AAD] hover:bg-white hover:border-white transition-all bg-white/5 shadow-xs"
                >
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href={contact?.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white hover:text-[#004AAD] hover:bg-white hover:border-white transition-all bg-white/5 shadow-xs"
                >
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0-.46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <h4 className="text-sm font-bold tracking-[0.2em] text-white uppercase border-b border-white/10 pb-2 w-full md:w-auto">
              Navigation
            </h4>
            <ul className="flex flex-col items-center md:items-start gap-2.5 text-[11px] text-white font-medium">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/#customized-interior" className="hover:text-white transition-colors">Customized Interior</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Selected Works</Link></li>
              <li><Link href="/how-we-work" className="hover:text-white transition-colors">How We Work (Project Stages)</Link></li>
              <li><Link href="/testimonials" className="hover:text-white transition-colors">Client Reviews (Wall of Love)</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ (Why Work With Us)</Link></li>
              <li><Link href="/book-consultation" className="hover:text-white transition-colors">Book a Consultation</Link></li>
            </ul>
          </div>

          {/* Column 3: How We Work Step-by-Step */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <h4 className="text-sm font-bold tracking-[0.2em] text-white uppercase border-b border-white/10 pb-2 w-full md:w-auto">
              How We Work
            </h4>
            <ul className="flex flex-col items-center md:items-start gap-2.5 text-[11px] font-medium w-full">   
              {service?.map((item, idx) => (
                <li key={idx} className="text-white hover:text-white transition-colors duration-200 cursor-default">
                  {item.num}. {item.title}
                </li>
              ))}
              <li className="pt-3">
                <Link
                  href="/how-we-work"
                  className="group inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-white hover:text-white transition-colors duration-200"
                >
                  Know More
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Workshop Location */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <h4 className="text-sm font-bold tracking-[0.2em] text-white uppercase border-b border-white/10 pb-2 w-full md:w-auto">
              Workshop & Contact
            </h4>
            <div className="flex flex-col items-center md:items-start gap-3 text-sm text-white leading-relaxed font-normal">
              <div>
                <span className="block font-bold text-white uppercase tracking-wider text-[10px]">Phone</span>
                <a href={`tel:${contact?.phone}`} className="hover:text-white transition-colors">{contact?.phone}</a>
              </div>
              <div>
                <span className="block font-bold text-white uppercase tracking-wider text-[10px]">Email</span>
                <a href={`mailto:${contact?.email}`} className="hover:text-white transition-colors break-words">
                  {contact?.email}
                </a>
              </div>
              <div>
                <span className="block font-bold text-white uppercase tracking-wider text-[10px]">Location</span>
                <div className="normal-case text-white mt-0.5" dangerouslySetInnerHTML={{ __html: contact?.address || "" }} />
              </div>
            </div>
          </div>

        </div>

        {/* Subfooter Copyright & Legal */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] tracking-wider text-white/40 font-medium uppercase">
          <div className="text-center md:text-left">
            &copy; {new Date().getFullYear()} PEPPE THE CARPENTER MØBELFABRIK A/S — COCHIN, KERALA 682021
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}