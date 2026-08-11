import React from "react";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

interface ContactDetailsProps {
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

export default function ContactDetails({ contact ,page}: ContactDetailsProps) {
  return (
    <section id="contact-details-section" className="py-24 px-8 w-full select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Details (Left) */}
        <div className="space-y-12">
          <div>
            <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3 font-bold">
             {page.badge}
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-950 uppercase mb-6">
              { page.title}
            </h2>
            <div className="text-zinc-800 text-sm md:text-base leading-relaxed normal-case max-w-lg font-light" dangerouslySetInnerHTML={{ __html: page.description }} />
          </div>

          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 border border-zinc-200 flex items-center justify-center text-zinc-950 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-zinc-950 mb-1">
                  Our Studio
                </h3>
                <div className="text-zinc-800 text-sm leading-relaxed normal-case max-w-sm" dangerouslySetInnerHTML={{ __html: contact.address }} />
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 border border-zinc-200 flex items-center justify-center text-zinc-950 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-zinc-950 mb-1">
                  Call Us
                </h3>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-zinc-800 hover:text-[#002b6b] text-sm font-mono transition-colors duration-200"
                >
                  {contact.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 border border-zinc-200 flex items-center justify-center text-zinc-950 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-zinc-950 mb-1">
                  Email Us
                </h3>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-zinc-800 hover:text-[#002b6b] text-sm transition-colors duration-200 normal-case"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Image (Right) - No shadow */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
          <Image
            src={page.image}
            alt="Peppe The Carpenter Workspace"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
