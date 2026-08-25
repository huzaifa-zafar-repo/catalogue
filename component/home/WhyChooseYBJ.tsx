"use client";

import Image from "next/image";

interface ReasonItem {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  alt: string;
}

const REASONS: ReasonItem[] = [
  {
    id: "quality",
    title: "Quality Assured",
    description: "We only offer original and quality books.",
    iconSrc: "/assets/3dicons/3dbadge.png",
    alt: "Quality Assured Icon",
  },
  {
    id: "prices",
    title: "Affordable Prices",
    description: "Best prices and exclusive discounts every day.",
    iconSrc: "/assets/3dicons/3dtag.png",
    alt: "Affordable Prices Icon",
  },
  {
    id: "payments",
    title: "Secure Payments",
    description: "Safe and hassle-free payment options.",
    iconSrc: "/assets/3dicons/3dshield.png",
    alt: "Secure Payments Icon",
  },
  {
    id: "readers",
    title: "Loved by Readers",
    description: "Trusted by thousands of happy customers.",
    iconSrc: "/assets/3dicons/3dheart.png",
    alt: "Loved by Readers Icon",
  },
];

export default function WhyChooseYBJ() {
  return (
    <section className="w-full bg-transparent py-10 sm:py-14 pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <h2 className="mb-6 text-left font-serif text-2xl font-bold tracking-tight text-neutral-900 sm:mb-8 sm:text-3xl">
          Why Choose Xintral Books?
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">
          {REASONS.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-[20px] border border-neutral-200/60 bg-white px-5 py-6 shadow-[0_3px_16px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:gap-5 sm:px-6"
            >
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
                <Image
                  src={item.iconSrc}
                  alt={item.alt}
                  width={64}
                  height={64}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold text-neutral-900 sm:text-[17px]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-snug text-neutral-500 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}