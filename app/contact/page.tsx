"use client";

import { useEffect } from "react";

export default function ContactPage() {
  useEffect(() => {
    window.location.href =
      "https://wa.me/923120031236?text=Hi%20Xintral%20Books,%20I%20want%20to%20get%20in%20touch.";
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-6 text-center font-sans">
      <div className="space-y-4 max-w-sm mx-auto bg-white p-8 rounded-3xl border border-neutral-200 shadow-lg">
        <div className="w-14 h-14 rounded-full bg-[#9C7A4F]/10 border border-[#9C7A4F]/20 flex items-center justify-center text-[#9C7A4F] mx-auto animate-bounce">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>
        <h2 className="text-xl font-serif font-bold text-neutral-900">
          Redirecting to WhatsApp...
        </h2>
        <p className="text-xs text-neutral-500 leading-relaxed">
          Connecting you directly to Xintral Books official WhatsApp support.
        </p>
        <a
          href="https://wa.me/923120031236?text=Hi%20Xintral%20Books,%20I%20want%20to%20get%20in%20touch."
          className="inline-block text-xs font-bold text-[#9C7A4F] underline pt-2"
        >
          Click here if you are not redirected automatically
        </a>
      </div>
    </div>
  );
}
