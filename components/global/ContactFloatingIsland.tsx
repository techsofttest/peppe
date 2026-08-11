"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.87 11.87 0 005.71 1.454h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactFloatingIsland( {whatsapp}:{whatsapp:string}) {
  const [isVisible, setIsVisible] = React.useState(true);
  const pathname = usePathname();

  React.useEffect(() => {
    const checkVisibility = () => {
      const isDesktop = window.innerWidth >= 1024;
      
      // Desktop Hero Section hide logic on Home page
      if (isDesktop && pathname === "/") {
        const heroHeight = window.innerHeight - 100;
        if (window.scrollY < heroHeight) {
          setIsVisible(false);
          return;
        }
      }

      // Mobile/Tablet Footer hide logic
      const isMobileOrTablet = window.innerWidth < 1024;
      if (isMobileOrTablet) {
        const footer = document.getElementById("contact");
        if (footer) {
          const footerRect = footer.getBoundingClientRect();
          // Hide when the footer top reaches within 50px of the viewport bottom
          const isOverlapping = footerRect.top < window.innerHeight - 50;
          setIsVisible(!isOverlapping);
          return;
        }
      }

      setIsVisible(true);
    };

    window.addEventListener("scroll", checkVisibility);
    window.addEventListener("resize", checkVisibility);
    checkVisibility();

    return () => {
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Quick Contact Floating Island"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 w-full max-w-fit pointer-events-none transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-full bg-white/40 dark:bg-zinc-950/40 backdrop-blur-xl backdrop-saturate-180 border border-white/40 dark:border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.18)] transition-all duration-300 hover:bg-white/50 dark:hover:bg-zinc-950/50 hover:border-white/60">
        {/* WhatsApp Button */}
        <Button
          href={whatsapp}
          variant="secondary"
          className="!rounded-full !bg-white !text-zinc-950 hover:!text-white shadow-md [&>span:nth-child(2)]:!bg-emerald-600 !px-4 sm:!px-6 !py-2.5 sm:!py-3.5 text-[8px] sm:text-[10px]"
        >
          <span className="flex items-center gap-1.5 sm:gap-2">
            <WhatsAppIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current shrink-0" />
            <span>WhatsApp</span>
          </span>
        </Button>

        {/* Contact Now Button */}
        <Button
          href="/contact"
          variant="secondary"
          className="!rounded-full !bg-white !text-zinc-950 hover:!text-white shadow-md [&>span:nth-child(2)]:!bg-[#004AAD] !px-4 sm:!px-6 !py-2.5 sm:!py-3.5 text-[8px] sm:text-[10px]"
        >
          <span>Contact Now</span>
        </Button>
      </div>
    </aside>
  );
}
