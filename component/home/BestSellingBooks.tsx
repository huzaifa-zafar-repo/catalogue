"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight, Star, ShoppingBag, Check } from "lucide-react";

// 👇 Yahan se sab kuch easily edit kar sakta hai
const CARDS_DESKTOP = 6;
const CARDS_TABLET = 3;
const CARDS_MOBILE = 2;
const CARD_GAP = 16;
const IMAGE_HEIGHT = "200px";
const IMAGE_BG = "#FAF8F5";
const IMAGE_PADDING = "12px";
const CARD_RADIUS = "16px";
const BG_COLOR = "transparent";
const CARD_BG = "#FFFFFF";
const ACCENT_COLOR = "#9C7A4F";

// 👇 Text sizes yahan se control
const TITLE_SIZE = "17px";
const AUTHOR_SIZE = "14px";
const RATING_SIZE = "14px";
const PRICE_SIZE = "18px";
const STAR_SIZE = 15;
const TITLE_MIN_HEIGHT = "46px"; // 👈 2 lines ke liye jagah reserve - isse sab cards ki height equal rehti hai chahe title 1 line ka ho ya 2 line ka

interface Book {
  id: string;
  title: string;
  author: string;
  rating: number;
  reviews?: number;
  price: string;
  imageSrc: string;
}

const BOOKS: Book[] = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    rating: 4.8,
    reviews: 124,
    price: "Rs. 1,850",
    imageSrc: "/assets/p1.png",
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    rating: 4.7,
    reviews: 98,
    price: "Rs. 1,650",
    imageSrc: "/assets/p1.png",
  },
  {
    id: "think-grow-rich",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    rating: 4.6,
    reviews: 85,
    price: "Rs. 1,450",
    imageSrc: "/assets/p1.png",
  },
  {
    id: "the-alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    rating: 4.8,
    reviews: 210,
    price: "Rs. 1,250",
    imageSrc: "/assets/p1.png",
  },
  {
    id: "rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    rating: 4.7,
    reviews: 176,
    price: "Rs. 1,550",
    imageSrc: "/assets/p1.png",
  },
  {
    id: "subtle-art",
    title: "The Subtle Art of Not Giving",
    author: "Mark Manson",
    rating: 4.6,
    reviews: 142,
    price: "Rs. 1,350",
    imageSrc: "/assets/p1.png",
  },
];

function useCardsPerView() {
  const [cardsPerView, setCardsPerView] = useState(CARDS_DESKTOP);

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w < 640) setCardsPerView(CARDS_MOBILE);
      else if (w < 1024) setCardsPerView(CARDS_TABLET);
      else setCardsPerView(CARDS_DESKTOP);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  return cardsPerView;
}

export default function BestSellingBooks() {
  const router = useRouter();
  const cardsPerView = useCardsPerView();
  const [page, setPage] = useState(0);

  const pages = useMemo(() => {
    const chunks: Book[][] = [];
    for (let i = 0; i < BOOKS.length; i += cardsPerView) {
      chunks.push(BOOKS.slice(i, i + cardsPerView));
    }
    return chunks;
  }, [cardsPerView]);

  useEffect(() => {
    setPage(0);
  }, [cardsPerView]);

  const totalPages = pages.length;
  const showArrows = totalPages > 1;

  const goNext = () => setPage((prev) => (prev + 1) % totalPages);
  const goPrev = () => setPage((prev) => (prev - 1 + totalPages) % totalPages);

  const handleAddToCart = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push("/xintral");
  };

  return (
    <section className="relative w-full py-10 sm:py-14" style={{ backgroundColor: BG_COLOR }}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            Best Selling Books
          </h2>
          <Link
            href="/xintral"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-800 transition-colors"
            onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT_COLOR)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "")}
          >
            View All
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">
          {showArrows && (
            <button
              onClick={goPrev}
              type="button"
              aria-label="Previous books"
              className="absolute -left-3 sm:-left-5 top-[38%] -translate-y-1/2 z-20 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white text-neutral-800 shadow-[0_4px_15px_rgba(0,0,0,0.12)] border border-neutral-100 transition-all hover:bg-neutral-900 hover:text-white hover:scale-105 active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>
          )}

          {showArrows && (
            <button
              onClick={goNext}
              type="button"
              aria-label="Next books"
              className="absolute -right-3 sm:-right-5 top-[38%] -translate-y-1/2 z-20 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white text-neutral-800 shadow-[0_4px_15px_rgba(0,0,0,0.12)] border border-neutral-100 transition-all hover:bg-neutral-900 hover:text-white hover:scale-105 active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          )}

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${page * 100}%)` }}
            >
              {pages.map((pageBooks, pageIndex) => (
                <div
                  key={pageIndex}
                  className="grid w-full shrink-0"
                  style={{
                    gridTemplateColumns: `repeat(${cardsPerView}, minmax(0, 1fr))`,
                    gap: `${CARD_GAP}px`,
                  }}
                >
                  {pageBooks.map((book) => {
                    return (
                      <div
                        key={book.id}
                        className="group flex flex-col justify-between overflow-hidden border border-neutral-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
                        style={{ borderRadius: CARD_RADIUS, backgroundColor: CARD_BG }}
                      >
                        {/* Book Image */}
                        <Link
                          href="/xintral"
                          className="relative block w-full overflow-hidden"
                          style={{ height: IMAGE_HEIGHT, backgroundColor: IMAGE_BG }}
                        >
                          <Image
                            src={book.imageSrc}
                            alt={book.title}
                            fill
                            unoptimized
                            className="object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-md"
                            style={{ padding: IMAGE_PADDING }}
                          />
                        </Link>

                        {/* Book Info */}
                        <div className="flex flex-col flex-1 justify-between p-4">
                          <div>
                            <h3
                              className="font-semibold text-neutral-900 line-clamp-2 transition-colors"
                              style={{ fontSize: TITLE_SIZE, minHeight: TITLE_MIN_HEIGHT }}
                              onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT_COLOR)}
                              onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                            >
                              <Link href="/xintral">{book.title}</Link>
                            </h3>
                            <p
                              className="text-neutral-400 mt-1 line-clamp-1"
                              style={{ fontSize: AUTHOR_SIZE }}
                            >
                              {book.author}
                            </p>

                            {/* Stars */}
                            <div className="mt-2.5 flex items-center gap-1">
                              <div className="flex items-center text-amber-400">
                                <Star size={STAR_SIZE} fill="currentColor" />
                                <Star size={STAR_SIZE} fill="currentColor" />
                                <Star size={STAR_SIZE} fill="currentColor" />
                                <Star size={STAR_SIZE} fill="currentColor" />
                                <Star size={STAR_SIZE} fill="currentColor" className="text-amber-400/50" />
                              </div>
                              <span
                                className="font-semibold text-neutral-600 ml-1"
                                style={{ fontSize: RATING_SIZE }}
                              >
                                ({book.rating})
                              </span>
                            </div>
                          </div>

                          {/* Price and Cart Button */}
                          <div className="mt-3 flex items-center justify-between pt-3 border-t border-neutral-100">
                            <span className="font-bold text-neutral-900" style={{ fontSize: PRICE_SIZE }}>
                              {book.price}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => handleAddToCart(book.id, e)}
                              aria-label={`Add ${book.title} to cart`}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white hover:bg-neutral-800 hover:scale-105 active:scale-95 transition-all duration-200"
                            >
                              <ShoppingBag size={15} strokeWidth={2} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          {showArrows && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {pages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  aria-label={`Go to page ${i + 1}`}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: i === page ? "22px" : "8px",
                    backgroundColor: i === page ? ACCENT_COLOR : "#E5E1DA",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}