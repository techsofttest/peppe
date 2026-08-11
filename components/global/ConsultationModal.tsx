"use client";

import React, { createContext, useContext, useState } from "react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";

interface ConsultationModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ConsultationModalContext = createContext<ConsultationModalContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export const useConsultationModal = () => useContext(ConsultationModalContext);

export function ConsultationModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => {
    setIsOpen(false);
    setSubmitted(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setConsent(false);
    }, 2500);
  };

  return (
    <ConsultationModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}

      {/* MODAL BACKDROP */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 animate-fadeIn">
          {/* Dark Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={closeModal}
          />

          {/* Modal Container with Light Frosted Liquid Glass Effect & Sharp Edges */}
          <div className="relative z-10 w-full max-w-xl rounded-none bg-white/85 backdrop-blur-2xl backdrop-saturate-180 border border-white/80 shadow-[0_16px_40px_0_rgba(0,0,0,0.18)] p-6 sm:p-10 text-left max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Close Button */}
            <button
              onClick={closeModal}
              aria-label="Close consultation modal"
              className="absolute top-6 right-6 p-2 text-zinc-900 hover:text-zinc-950 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header - Only Title */}
            <div className="mb-6">
              <h3 className="text-2xl md:text-3xl font-normal tracking-tight text-zinc-950 uppercase">
                Book a Consultation
              </h3>
            </div>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xl mb-2">
                  ✓
                </div>
                <h4 className="text-lg font-medium text-zinc-950">Enquiry Received!</h4>
                <p className="text-sm text-zinc-950 max-w-xs">
                  Thank you for reaching out. We will contact you regarding your consultation details soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full flex flex-col items-start gap-4">
                {/* Full Name */}
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full name *"
                  required
                  className="w-full border border-zinc-200 bg-white/80 px-4 py-3 text-sm tracking-wider font-medium placeholder-zinc-400 text-zinc-950 focus:outline-none focus:border-zinc-950 focus:bg-white transition-colors rounded-none"
                />

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@email.com *"
                  required
                  className="w-full border border-zinc-200 bg-white/80 px-4 py-3 text-sm tracking-wider font-medium placeholder-zinc-400 text-zinc-950 focus:outline-none focus:border-zinc-950 focus:bg-white transition-colors rounded-none"
                />

                {/* Subject */}
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Subject *"
                  required
                  className="w-full border border-zinc-200 bg-white/80 px-4 py-3 text-sm tracking-wider font-medium placeholder-zinc-400 text-zinc-950 focus:outline-none focus:border-zinc-950 focus:bg-white transition-colors rounded-none"
                />

                {/* Message */}
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project/space *"
                  rows={4}
                  required
                  className="w-full border border-zinc-200 bg-white/80 px-4 py-3 text-sm tracking-wider font-medium placeholder-zinc-400 text-zinc-950 focus:outline-none focus:border-zinc-950 focus:bg-white transition-colors rounded-none resize-none"
                />

                {/* Consent */}
                <div className="flex items-start gap-3 mt-1 text-sm text-zinc-950 leading-relaxed">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="w-3.5 h-3.5 mt-0.5 accent-zinc-950 cursor-pointer flex-shrink-0"
                  />
                  <p className="normal-case">
                    By submitting this form, you consent to let Peppe The Carpenter contact you about interior design options. Read our{" "}
                    <a href="#contact" className="underline hover:text-zinc-950 transition-colors">
                      consent agreement
                    </a>
                    .
                  </p>
                </div>

                {/* Submit Button */}
                <div className="w-full flex justify-start mt-3">
                  <Button variant="primary" className="w-full sm:w-auto">
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </ConsultationModalContext.Provider>
  );
}
