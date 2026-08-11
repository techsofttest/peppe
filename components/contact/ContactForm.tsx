"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch(`${API_URL}/contact-form`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || (result.errors ? Object.values(result.errors).flat().join(" ") : "Failed to submit form.")
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section className="py-24 px-8 w-full select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image (Left) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 lg:order-1 order-2">
          <Image
            src="/works/bed-room/bed-room14.jpg"
            alt="Custom architectural woodwork planning"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Form (Right) */}
        <div className="space-y-8 lg:order-2 order-1">
          <div>
            <span className="text-zinc-900 text-[10px] tracking-[0.4em] uppercase block mb-3 font-bold">
              Write to Us
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-950 uppercase mb-6">
              Send a Message
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case"
                placeholder="Enter your name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                  Your Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case"
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-[10px] font-bold tracking-widest uppercase text-zinc-950 mb-2">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3.5 bg-transparent border border-zinc-200 text-zinc-950 focus:border-zinc-950 focus:outline-none transition-colors duration-200 rounded-none text-sm normal-case resize-none"
                placeholder="Describe your design project requirements..."
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full sm:w-auto bg-zinc-950 text-white px-6 py-3.5 text-sm uppercase tracking-wider disabled:opacity-50 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {status === "sending" ? "Sending..." : "Submit Inquiry"}
              </button>
            </div>

            {status === "success" && (
              <p className="text-emerald-700 text-sm font-bold uppercase tracking-widest mt-4">
                Message sent successfully! We will get back to you shortly.
              </p>
            )}

            {status === "error" && (
              <p className="text-red-600 text-sm font-bold uppercase tracking-widest mt-4">
                {errorMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}