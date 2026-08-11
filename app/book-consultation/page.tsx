"use client";

import React, { useState } from "react";
import PageBanner from "@/components/global/PageBanner";
import Button from "@/components/ui/Button";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

export default function BookConsultationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Full Home Interior",
    consultationDate: "",
    timeSlot: "Morning (09:00 AM - 12:00 PM)",
    notes: "",
  });

  const [status, setStatus] = useState<"idle" | "booking" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("booking");
    setErrorMessage("");

    try {
      const response = await fetch(`${API_URL}/form`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: "Full Home Interior",
          consultationDate: "",
          timeSlot: "Morning (09:00 AM - 12:00 PM)",
          notes: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(resData.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Booking submit error:", err);
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <>
      {/* Banner */}
      <PageBanner
        subtitle="DESIGN STUDY"
        title="Book a Consultation"
        bgImage="/page-bg/book-consultation.png"
        targetId="booking-form-section"
      />

      <main
        className="min-h-screen bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: "url('/page-bg/closeup-marble-textured.jpg')" }}
      >
        <div className="absolute inset-0 bg-white/40 pointer-events-none" />
        <section id="booking-form-section" className="py-24 px-8 w-full select-none relative z-10">
          <div className="max-w-3xl mx-auto border border-zinc-200 p-8 md:p-12 bg-white">
            {/* Header info */}
            <div className="mb-10">
              <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3 font-bold">
                Reserve Slot
              </span>
              <h2 className="text-3xl font-light tracking-tight text-zinc-950 uppercase mb-4">
                Schedule a Visit
              </h2>
              <p className="text-zinc-800 text-sm leading-relaxed normal-case font-light">
                Provide your details below to schedule an on-site or studio consultation with our head design architect.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Contact grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case"
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              {/* Selection details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="projectType" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                    Project Category
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case cursor-pointer"
                  >
                    <option value="Full Home Interior">Full Home Interior</option>
                    <option value="Modular Kitchen">Modular Kitchen</option>
                    <option value="Bespoke wardrobes">Bespoke Wardrobes</option>
                    <option value="Custom Living Space">Custom Living Space</option>
                    <option value="Office or Commercial">Office or Commercial</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="consultationDate" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="consultationDate"
                    name="consultationDate"
                    required
                    value={formData.consultationDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case cursor-pointer"
                  />
                </div>
              </div>

              {/* Time slot selection */}
              <div>
                <label htmlFor="timeSlot" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                  Preferred Time Slot
                </label>
                <select
                  id="timeSlot"
                  name="timeSlot"
                  value={formData.timeSlot}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case cursor-pointer"
                >
                  <option value="Morning (09:00 AM - 12:00 PM)">Morning (09:00 AM - 12:00 PM)</option>
                  <option value="Afternoon (01:00 PM - 04:00 PM)">Afternoon (01:00 PM - 04:00 PM)</option>
                  <option value="Evening (04:00 PM - 07:00 PM)">Evening (04:00 PM - 07:00 PM)</option>
                </select>
              </div>

              {/* Additional notes */}
              <div>
                <label htmlFor="notes" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                  Project Notes & Details
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case resize-none"
                  placeholder="Describe your property details, style preferences, or dimensions..."
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={status === "booking"}
                  className="w-full sm:w-auto bg-zinc-950 text-white px-6 py-3.5 text-sm uppercase tracking-wider disabled:opacity-50"
                >
                  {status === "booking" ? "Processing..." : "Confirm Consultation Appointment"}
                </button>
              </div>

              {/* Feedback Notifications */}
              {status === "success" && (
                <p className="text-emerald-700 text-sm font-bold uppercase tracking-widest mt-4 text-center">
                  Appointment request received! We will contact you shortly to confirm the slot.
                </p>
              )}

              {status === "error" && (
                <p className="text-red-600 text-sm font-bold tracking-wide mt-4 text-center">
                  {errorMessage}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>
    </>
  );
}