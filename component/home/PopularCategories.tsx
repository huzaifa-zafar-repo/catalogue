"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// 👇 Yahan se sab kuch easily edit kar sakta hai - sizes, colors, spacing
const CARD_WIDTH = "200px";       // card ki width
const CARD_HEIGHT = "230px";      // card ki height (ye fix rahegi, icon size se nahi badhegi)
const CARD_GAP = "16px";          // cards ke beech ka gap
const ICON_SLOT_HEIGHT = "100px"; // card ke andar icon ke liye reserved jagah (layout isi se calculate hota hai)
const ICON_SIZE = "130px";        // actual image ka size - isko jitna marzi badhao, card nahi badhegi
const ICON_SHADOW = "drop-shadow(0 14px 18px rgba(0,0,0,0.18))"; // 👈 image ka shadow - yahan se control kar
const BG_COLOR = "transparent";       // section ka background
const ACCENT_COLOR = "#9C7A4F";   // hover pe link ka color

interface CategoryItem {
  id: string;
  name: string;
  count: string;
  iconSrc: string;
  href: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: "fiction",
    name: "Fiction",
    count: "1200+ Books",
    iconSrc: "/assets/3dicons/3dbook.png",
    href: "/xintral",
  },
  {
    id: "self-help",
    name: "Self Help",
    count: "950+ Books",
    iconSrc: "/assets/3dicons/3dbulb.png",
    href: "/xintral",
  },
  {
    id: "business",
    name: "Business",
    count: "800+ Books",
    iconSrc: "/assets/3dicons/3dbag.png",
    href: "/xintral",
  },
  {
    id: "science",
    name: "Science",
    count: "650+ Books",
    iconSrc: "/assets/3dicons/3dlab.png",
    href: "/xintral",
  },
  {
    id: "history",
    name: "History",
    count: "500+ Books",
    iconSrc: "/assets/3dicons/3dpillar.png",
    href: "/xintral",
  },
  {
    id: "children",
    name: "Children",
    count: "1100+ Books",
    iconSrc: "/assets/3dicons/3dbear.png",
    href: "/xintral",
  },
];

export default function PopularCategories() {
  return (
    <section className="w-full py-10 sm:py-14" style={{ backgroundColor: BG_COLOR }}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between sm:mb-8">
          <h2 className="font-serif text-[26px] font-bold tracking-tight text-neutral-900 sm:text-[30px]">
            Popular Categories
          </h2>
          <Link
            href="/xintral"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-800 transition-colors sm:text-sm"
            onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT_COLOR)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "")}
          >
            View All Categories
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Categories Grid - 2 cards per row on mobile, flex on desktop */}
        <div className="grid grid-cols-2 gap-3.5 sm:flex sm:flex-wrap sm:justify-start sm:gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group relative flex flex-col items-center justify-end overflow-visible rounded-[20px] border border-neutral-200/60 bg-white px-3 py-5 text-center shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_10px_26px_rgba(0,0,0,0.07)] sm:w-[200px] sm:h-[230px] sm:px-4 sm:py-6 sm:rounded-[22px] w-full h-[205px]"
            >
              {/* Icon slot */}
              <div
                className="relative mb-2 flex shrink-0 items-end justify-center w-full"
                style={{ height: ICON_SLOT_HEIGHT }}
              >
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110px] h-[110px] sm:w-[130px] sm:h-[130px]"
                >
                  <Image
                    src={cat.iconSrc}
                    alt={cat.name}
                    fill
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                    style={{ filter: ICON_SHADOW }}
                  />
                </div>
              </div>

              <h3 className="text-[15px] font-semibold text-neutral-900 sm:text-[17px]">
                {cat.name}
              </h3>
              <p className="mt-1 text-[12px] font-medium text-neutral-400 sm:mt-1.5 sm:text-[13px]">
                {cat.count}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}