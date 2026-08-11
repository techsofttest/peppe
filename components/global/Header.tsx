"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { useConsultationModal } from "@/components/global/ConsultationModal";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const { openModal } = useConsultationModal();
  const pathname = usePathname();

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1082);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const pathParts = pathname.split("/").filter(Boolean);
  const isBlogsDetail = pathParts[0] === "blogs" && pathParts.length === 2;
  const isCustomizedInteriorDetail = pathParts[0] === "customized-interior";
  const forceBg = isBlogsDetail || isCustomizedInteriorDetail;

  useEffect(() => {
    let prevScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      // Identify if current path is a dynamic projects details subpage (e.g. /projects/slug)
      const isProjectDetail = pathParts[0] === "projects" && pathParts.length === 2;

      if (isProjectDetail) {
        if (currentScrollY > prevScrollY && currentScrollY > 150) {
          setIsVisible(false); // Scrolling down: hide header
        } else {
          setIsVisible(true); // Scrolling up: show header
        }
      } else {
        setIsVisible(true); // Default behavior on other pages: always show
      }

      prevScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Close mobile menu when path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const hasBg = isScrolled || forceBg || isMobileMenuOpen;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Our Portfolio" },
    { href: "/how-we-work", label: "How We Work" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/blogs", label: "Blogs" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-4 transition-all duration-300 transform ${isVisible ? "translate-y-0" : "-translate-y-full"
          } ${hasBg
            ? "bg-white border-b border-zinc-100"
            : "bg-transparent border-b border-transparent"
          }`}
      >
        <Link href="/" className="relative block w-36 h-14 z-50">
          <Image
            src="/logo/logo2.png"
            alt="Peppe The Carpenter"
            fill
            sizes="(max-width: 768px) 176px, 176px"
            className={`object-contain transition-all duration-300 ${hasBg ? "" : "filter invert brightness-0"
              }`}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={`${isDesktop ? "flex" : "hidden"} items-center gap-10`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative group py-1 text-[12px] font-medium tracking-wider uppercase transition-colors duration-300 ${hasBg ? "text-[#002b6b] hover:text-[#004AAD]" : "text-zinc-100 hover:text-white"
                }`}
            >
              {link.label}
              <span className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${hasBg ? "bg-[#002b6b]" : "bg-white"}`} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <Button
              href="/book-consultation"
              variant={hasBg ? "primary" : "secondary"}
            >
              Book a Consultation
            </Button>
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`${isDesktop ? "hidden" : "flex"} p-2 rounded-full transition-colors z-50 items-center justify-center ${hasBg ? "text-[#002b6b]" : "text-white"
              }`}
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between items-end">
              <span
                className={`h-[1.5px] bg-current transition-all duration-300 rounded-full ${isMobileMenuOpen ? "w-6 rotate-45 translate-y-[9px]" : "w-6"
                  }`}
              />
              <span
                className={`h-[1.5px] bg-current transition-all duration-300 rounded-full ${isMobileMenuOpen ? "opacity-0 w-0" : "w-4"
                  }`}
              />
              <span
                className={`h-[1.5px] bg-current transition-all duration-300 rounded-full ${isMobileMenuOpen ? "w-6 -rotate-45 -translate-y-[9.5px]" : "w-5"
                  }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay Menu */}
      <div
        className={`fixed top-0 left-0 right-0 bg-white z-40 ${isDesktop ? "hidden" : "flex"} flex-col pt-24 px-8 pb-8 shadow-2xl border-b border-zinc-100 transition-transform duration-500 ease-in-out transform ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
      >
        <nav className="flex flex-col gap-4.5 text-left my-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#002b6b] hover:text-[#004AAD] text-base font-semibold tracking-wider uppercase border-b border-zinc-100 pb-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="w-full pt-2 flex flex-col gap-4">
          <Button
            href="/book-consultation"
            variant="primary"
            className="w-full text-center py-3"
          >
            Book a Consultation
          </Button>
        </div>
      </div>
    </>
  );
}
