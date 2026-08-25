// components/home/Hero.tsx
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/xintral");
  };

  return (
    <section
      className="
        relative w-full overflow-hidden
        min-h-[560px] sm:min-h-[680px] lg:min-h-[820px]
        flex items-center
        bg-cover bg-no-repeat
        bg-[position:68%_center]
        sm:bg-[position:62%_center]
        md:bg-[position:58%_center]
        lg:bg-center
      "
      style={{ backgroundImage: "url('/assets/hero.png')" }}
    >
      {/* Soft warm-white veil — tablet & mobile only, for text readability. Desktop stays clean. */}
      <div
        className="
          absolute inset-0
          bg-[#FAF7F2]/84
          lg:hidden
        "
        aria-hidden="true"
      />

      {/* Left content — everything on the right already exists inside hero.png */}
      <div
        className="
          relative z-10
          w-full
          px-5 sm:px-10 lg:px-20
          max-w-[560px] lg:max-w-[47%]
        "
      >
        {/* Badge */}
        <span
          className="
            inline-flex items-center
            rounded-full bg-white/70 backdrop-blur-[2px]
            border border-black/5
            px-4 py-1.5
            text-[11px] sm:text-xs font-semibold tracking-[0.15em]
            text-neutral-800
          "
        >
          EXPLORE. LEARN. GROW
        </span>

        {/* Heading */}
        <h1
          className="
            mt-4 sm:mt-5
            font-serif font-bold
            text-[2.25rem] leading-[1.1]
            sm:text-5xl sm:leading-[1.1]
            lg:text-6xl lg:leading-[1.08]
            text-neutral-900
          "
        >
          Your Destination
          <br />
          for{" "}
          <span className="text-[#B8894A]">Knowledge</span>
        </h1>

        {/* Description */}
        <p
          className="
            mt-4 sm:mt-5
            text-sm sm:text-base
            leading-relaxed
            text-neutral-600
            max-w-[420px] sm:max-w-[460px]
          "
        >
          Discover books that inspire, educate, and entertain. From
          bestsellers to hidden gems – find your next great read at Xintral Books.
        </p>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          className="
            mt-6 sm:mt-8
            flex items-center
            w-full max-w-[440px] sm:max-w-[480px]
            rounded-full
            bg-white
            shadow-[0_8px_30px_rgba(0,0,0,0.08)]
            p-1.5 sm:p-2
          "
        >
          <label htmlFor="hero-search" className="sr-only">
            Search for books, authors, categories
          </label>
          <input
            id="hero-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for books, authors, categories..."
            className="
              flex-1 min-w-0
              bg-transparent
              px-3 sm:px-4 py-2
              text-sm sm:text-base
              text-neutral-800 placeholder:text-neutral-400
              outline-none
            "
          />
          <button
            type="submit"
            aria-label="Search"
            className="
              flex-shrink-0
              flex items-center justify-center
              w-10 h-10 sm:w-11 sm:h-11
              rounded-full
              bg-[#B8894A]
              text-white
              transition-transform duration-200
              hover:scale-105
              focus:outline-none focus:ring-2 focus:ring-[#B8894A]/50 focus:ring-offset-2
            "
          >
            <Search size={18} />
          </button>
        </form>

        {/* Buttons */}
        <div className="mt-7 sm:mt-9 flex items-center gap-6 sm:gap-8">
          <Link
            href="/catalogue"
            className="
              group inline-flex items-center gap-2
              rounded-full bg-neutral-900 text-white
              px-5 sm:px-6 py-3
              text-sm sm:text-base font-medium
              transition-all duration-200
              hover:bg-neutral-800 hover:-translate-y-0.5
              focus:outline-none focus:ring-2 focus:ring-neutral-900/40 focus:ring-offset-2
            "
          >
            Shop Now
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>

          <a
            href="https://wa.me/923120031236?text=Hi%20Xintral%20Books,%20I%20want%20to%20learn%20more."
            target="_blank"
            rel="noopener noreferrer"
            className="
              relative inline-block
              text-sm sm:text-base font-medium text-neutral-900
              pb-1
              after:content-['']
              after:absolute after:left-0 after:bottom-0
              after:h-[2px] after:w-full
              after:bg-[#B8894A]
              after:origin-left after:scale-x-100
              hover:after:scale-x-0
              after:transition-transform after:duration-300
            "
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}