// components/home/Hero.tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/923120031236";

export default function Hero() {
  const router = useRouter();

  return (
    <section
      className="
        relative w-full overflow-hidden
        min-h-[640px] sm:min-h-[720px] lg:min-h-[880px]
        flex items-center
        bg-[#FAFBFF]
        bg-cover bg-no-repeat
        bg-[position:72%_center]
        sm:bg-[position:66%_center]
        md:bg-[position:60%_center]
        lg:bg-right
      "
      style={{ backgroundImage: "url('/assets/xintral.png')" }}
    >
      {/* Readability veil — mobile/tablet only. Desktop stays clean over the artwork. */}
      <div
        className="absolute inset-0 bg-[#FAFBFF]/88 lg:hidden"
        aria-hidden="true"
      />

      {/* Ambient brand glow — the one signature flourish, sits behind everything */}
      <div
        className="
          pointer-events-none absolute -z-0
          -top-24 -left-24 sm:-top-32 sm:-left-32
          w-[440px] h-[440px] sm:w-[580px] sm:h-[580px]
          rounded-full
          bg-gradient-to-br from-[#2563EB]/14 via-[#7C3AED]/10 to-transparent
          blur-3xl
        "
        aria-hidden="true"
      />

      {/* Left content */}
      <div
        className="
          relative z-10
          w-full
          px-5 sm:px-10 lg:px-20
          max-w-[660px] lg:max-w-[52%]
        "
      >
        {/* Back button — pill with a distinct icon chip */}
        <button
          type="button"
          onClick={() => router.push("/")}
          className="
            group relative inline-flex items-center gap-2.5
            rounded-full bg-white/90 backdrop-blur-sm
            border border-black/[0.06]
            shadow-[0_2px_12px_rgba(15,23,42,0.07)]
            pl-2 pr-5 py-2
            text-sm font-semibold text-neutral-700
            transition-all duration-200
            hover:shadow-[0_6px_20px_rgba(37,99,235,0.16)] hover:border-[#2563EB]/20 hover:text-neutral-900
            focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:ring-offset-2
          "
        >
          <span
            className="
              flex items-center justify-center
              w-7 h-7 rounded-full
              bg-gradient-to-br from-[#2563EB] to-[#7C3AED]
              text-white
              transition-transform duration-200
              group-hover:-translate-x-0.5
            "
          >
            <ArrowLeft size={14} strokeWidth={2.5} />
          </span>
          Back
        </button>

        {/* Logo */}
        <div className="mt-9 sm:mt-11">
          <Image
            src="/assets/xlogo.png"
            alt="Xintral Digital Solutions"
            width={280}
            height={74}
            priority
            className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
          />
        </div>

        {/* Eyebrow */}
        <span
          className="
            mt-7 sm:mt-9
            inline-block
            text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase
            text-[#2563EB]
          "
        >
          Digital Solutions Studio
        </span>

        {/* Heading */}
        <h1
          className="
            mt-3
            font-sans font-extrabold
            text-[2.6rem] leading-[1.08]
            sm:text-6xl sm:leading-[1.05]
            lg:text-7xl lg:leading-[1.02]
            tracking-tight
            text-neutral-900
          "
        >
          Digital Solutions
          <br />
          That{" "}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
            Drive Results
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            mt-6 sm:mt-7
            text-base sm:text-lg
            leading-relaxed
            text-neutral-600
            max-w-[500px]
          "
        >
          This demo website was built on behalf of Xintral Digital
          Solutions. For a complete, custom-built website or software
          product, get in touch with the Xintral team directly.
        </p>

        {/* CTA */}
        <div className="mt-9 sm:mt-11">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              window.open(WHATSAPP_URL, "_blank");
            }}
            className="
              group inline-flex items-center justify-center gap-2.5
              rounded-full
              bg-gradient-to-r from-[#2563EB] to-[#7C3AED]
              text-white
              px-8 sm:px-9 py-4 sm:py-4.5
              text-sm sm:text-base font-bold tracking-wide
              shadow-[0_10px_30px_rgba(37,99,235,0.28)]
              transition-all duration-200
              hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(124,58,237,0.36)]
              focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 focus:ring-offset-2
              w-full sm:w-auto
            "
          >
            Contact Xintral
            <Send
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}