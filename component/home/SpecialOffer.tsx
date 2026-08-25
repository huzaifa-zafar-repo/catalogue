"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SpecialOffer() {
  return (
    <section className="w-full bg-transparent py-8 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div
          className="
            relative w-full overflow-hidden rounded-2xl sm:rounded-3xl
            bg-cover bg-center
            min-h-[290px] sm:min-h-[320px] lg:min-h-[360px]
            flex items-center justify-center
            shadow-[0_4px_24px_rgba(0,0,0,0.06)]
          "
          style={{
            backgroundImage: "url('/assets/cta.png')",
            backgroundPosition: "center",
          }}
        >
          {/* Content */}
          <div className="relative z-10 w-full max-w-[420px] px-6 py-12 text-center sm:max-w-[440px] sm:px-0 sm:py-10 sm:text-left lg:max-w-[480px]">
            <h2 className="font-serif text-[24px] font-bold leading-tight tracking-tight text-neutral-900 sm:text-[32px] lg:text-[40px]">
              Special Offer for Book Lovers!
            </h2>

            <p className="mt-3 text-[14px] leading-relaxed text-neutral-800 sm:mt-4 sm:text-base lg:text-lg">
              Get up to <span className="font-semibold">30%</span> off on selected bestsellers.
              <br className="hidden sm:inline" />
              {" "}Limited time offer.
            </p>

            <div className="mt-7 flex justify-center sm:mt-8 sm:justify-start">
              <Link
                href="/xintral"
                className="
                  group inline-flex items-center gap-2.5
                  rounded-full bg-neutral-900 px-7 py-3.5
                  text-sm font-semibold text-white
                  shadow-md transition-all duration-200
                  hover:bg-neutral-800 hover:scale-105 active:scale-95
                  sm:px-7 sm:py-3.5 sm:text-base
                "
              >
                Explore Now
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}