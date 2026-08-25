"use client";

import Image from "next/image";

// 👇 Sirf yahan se control kar - icon size, spacing, sab kuch
const ICON_SIZE = "80px";      // 👈 icon ka size (pehle 112-128px tha, ab chota kar diya)
const ICON_GAP = "16px";       // icon aur text ke beech ka gap
const BG_COLOR = "transparent";    // section ka background

interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  alt: string;
}

const BENEFITS: BenefitItem[] = [
  {
    id: "selection",
    title: "Wide Selection",
    description: "Thousands of books across all genres",
    iconSrc: "/assets/3dicons/3dfiles.png",
    alt: "Wide Selection Icon",
  },
  {
    id: "original",
    title: "100% Original",
    description: "Genuine books from trusted publishers",
    iconSrc: "/assets/3dicons/3dshield.png",
    alt: "100% Original Icon",
  },
  {
    id: "delivery",
    title: "Fast Delivery",
    description: "Quick and reliable delivery at your door",
    iconSrc: "/assets/3dicons/3dtruck.png",
    alt: "Fast Delivery Icon",
  },
  {
    id: "support",
    title: "24/7 Support",
    description: "We're here to help you anytime",
    iconSrc: "/assets/3dicons/3dheadphone.png",
    alt: "24/7 Support Icon",
  },
];

export default function BenefitsBar() {
  return (
    <section className="w-full py-6 sm:py-8" style={{ backgroundColor: BG_COLOR }}>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-[20px] border border-neutral-200/50 bg-white px-6 py-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] sm:px-8 sm:py-8 lg:px-10">
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 xs:grid-cols-2 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-0">
            {BENEFITS.map((item) => (
              <div key={item.id} className="flex items-center" style={{ gap: ICON_GAP }}>
                <div
                  className="relative shrink-0"
                  style={{ width: ICON_SIZE, height: ICON_SIZE }}
                >
                  <Image
                    src={item.iconSrc}
                    alt={item.alt}
                    fill
                    className="object-contain drop-shadow-sm"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-semibold leading-tight text-neutral-900 sm:text-base">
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
      </div>
    </section>
  );
}