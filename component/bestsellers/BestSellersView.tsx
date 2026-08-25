"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import WhyChooseYBJ from "../home/WhyChooseYBJ";
import ProductDetailModal from "../common/ProductDetailModal";
import {
  Search,
  Heart,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  GraduationCap,
  Sparkles,
  BookText,
  School,
  FileSpreadsheet,
  Smile,
  Grid,
  MessageCircle,
  Trophy,
} from "lucide-react";

const WHATSAPP_NUMBER = "923120031236";

export interface BookItem {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  rating: number;
  inStock: boolean;
  coverBg: string;
  coverTextColor: string;
  accentColor?: string;
  image?: string;
}

// Exactly 12 Top Bestselling Books
const BESTSELLER_BOOKS: BookItem[] = [
  {
    id: "bs1",
    title: "Atomic Habits",
    author: "James Clear",
    price: 1450,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#F4F0EA]",
    coverTextColor: "text-[#111111]",
    accentColor: "#3D3A35",
  },
  {
    id: "bs2",
    title: "How to Win Friends & Influence People",
    author: "Dale Carnegie",
    price: 1250,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#0A2B4C]",
    coverTextColor: "text-white",
    accentColor: "#F59E0B",
  },
  {
    id: "bs3",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 950,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#111111]",
    coverTextColor: "text-white",
    accentColor: "#FBBF24",
  },
  {
    id: "bs4",
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    price: 1350,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#FF4F00]",
    coverTextColor: "text-black",
    accentColor: "#000000",
  },
  {
    id: "bs5",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    price: 1650,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#F6F3EB]",
    coverTextColor: "text-[#111111]",
    accentColor: "#78350F",
  },
  {
    id: "bs6",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 1400,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#D8E5ED]",
    coverTextColor: "text-[#112A3E]",
    accentColor: "#1E3A8A",
  },
  {
    id: "bs7",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    price: 1200,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-gradient-to-b from-[#3D144A] via-[#611F5A] to-[#D65A31]",
    coverTextColor: "text-white",
    accentColor: "#F59E0B",
  },
  {
    id: "bs8",
    title: "The 5 AM Club",
    author: "Robin Sharma",
    price: 1300,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-white",
    coverTextColor: "text-neutral-900",
    accentColor: "#DC2626",
  },
  {
    id: "bs9",
    title: "IKIGAI: The Japanese Secret to a Long & Happy Life",
    author: "Héctor García & Francesc Miralles",
    price: 1150,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#DBECE7]",
    coverTextColor: "text-[#0D3B2E]",
    accentColor: "#059669",
  },
  {
    id: "bs10",
    title: "Deep Work: Rules for Focused Success",
    author: "Cal Newport",
    price: 1400,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#F5C518]",
    coverTextColor: "text-black",
    accentColor: "#000000",
  },
  {
    id: "bs11",
    title: "Oxford Advanced Learner's Dictionary 10th Edition",
    author: "Oxford University Press",
    price: 3200,
    category: "University Books",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#002147]",
    coverTextColor: "text-white",
    accentColor: "#D97706",
  },
  {
    id: "bs12",
    title: "FSc Physics Textbook Part 1 (Class 11)",
    author: "Punjab Textbook Board",
    price: 680,
    category: "School Books",
    rating: 4.6,
    inStock: true,
    coverBg: "bg-[#1E3A8A]",
    coverTextColor: "text-white",
    accentColor: "#3B82F6",
  },
];

const CATEGORIES = [
  { id: "All Books", label: "All Books", icon: BookOpen, count: 5120 },
  { id: "Novels", label: "Novels", icon: BookText, count: 1850 },
  { id: "School Books", label: "School Books", icon: School, count: 1240 },
  { id: "University Books", label: "University Books", icon: GraduationCap, count: 980 },
  { id: "Islamic Books", label: "Islamic Books", icon: Sparkles, count: 760 },
  { id: "Competitive Exams", label: "Competitive Exams", icon: FileSpreadsheet, count: 890 },
  { id: "Children Books", label: "Children Books", icon: Smile, count: 640 },
  { id: "Others", label: "Others", icon: Grid, count: 420 },
];

// Helper to render 3D physical book cover artwork with real internet images
function BookCoverArtwork({ book }: { book: BookItem }) {
  const titleLower = book.title.toLowerCase();

  // Real Internet Cover Images Mapping by Open Library ISBN
  const realCoverImages: Record<string, string> = {
    "atomic habits": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    "win friends": "https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg",
    "think and grow rich": "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
    "subtle art": "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg",
    "sapiens": "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
    "psychology of money": "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    "rich dad poor dad": "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
    "5 am club": "https://covers.openlibrary.org/b/isbn/9781443456623-L.jpg",
    "ikigai": "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
    "deep work": "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    "oxford": "https://covers.openlibrary.org/b/isbn/9780194799003-L.jpg",
    "physics": "https://covers.openlibrary.org/b/isbn/9780131359338-L.jpg",
  };

  const matchedKey = Object.keys(realCoverImages).find((key) => titleLower.includes(key));
  const defaultCover =
    book.image ||
    (matchedKey ? realCoverImages[matchedKey] : "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg");

  const [imgSrc, setImgSrc] = useState<string>(defaultCover);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden select-none bg-[#FAF8F5] shadow-sm">
      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/45 via-black/15 to-transparent z-20 pointer-events-none" />
      <Image
        src={imgSrc}
        alt={book.title}
        fill
        priority
        unoptimized
        onError={() => setImgSrc("https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg")}
        className="object-cover object-center rounded-xl"
      />
    </div>
  );

  const render3DBook = (content: React.ReactNode, bgColor: string, borderColor: string = "border-black/35") => (
    <div
      className={`relative w-full h-full ${bgColor} rounded-r-[5px] rounded-l-[2px] shadow-[6px_10px_22px_rgba(0,0,0,0.22),1px_1px_3px_rgba(0,0,0,0.1)] border-l-[5px] ${borderColor} border-r-[2px] border-r-white/30 border-b-[2px] border-b-black/20 p-3.5 flex flex-col justify-between overflow-hidden select-none group-hover:scale-[1.03] transition-transform duration-300`}
    >
      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/40 via-black/15 to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-white/40 via-neutral-300/30 to-black/20 z-20 pointer-events-none" />
      {content}
    </div>
  );

  if (titleLower.includes("atomic habits")) {
    return render3DBook(
      <>
        <div className="text-center pt-1 z-10">
          <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.25em] font-bold uppercase text-[#444]">
            JAMES CLEAR
          </span>
        </div>
        <div className="text-center z-10 py-1">
          <h4 className="font-serif font-black text-lg sm:text-xl tracking-wider text-[#111] leading-none uppercase">
            ATOMIC<br />HABITS
          </h4>
          <p className="text-[9px] sm:text-[10px] font-sans font-semibold text-[#666] mt-1.5 tracking-tight">
            Tiny Changes, Remarkable Results
          </p>
        </div>
        <div className="flex justify-center items-center py-1 z-10 opacity-90">
          <span className="text-2xl">⚛️</span>
        </div>
      </>,
      "bg-[#F4F0EA]",
      "border-[#3D3A35]"
    );
  }

  if (titleLower.includes("win friends")) {
    return render3DBook(
      <>
        <div className="text-center pt-1 z-10">
          <span className="text-[9px] font-serif font-bold tracking-widest uppercase text-blue-200">
            DALE CARNEGIE
          </span>
        </div>
        <div className="text-center z-10 py-1">
          <h4 className="font-serif font-bold text-base sm:text-lg leading-tight text-white">
            How to Win<br />Friends &<br />Influence People
          </h4>
        </div>
        <div className="flex justify-between items-end pt-1 z-10">
          <span className="text-xl">🤝</span>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-600 border border-yellow-200 shadow-md flex flex-col items-center justify-center text-center p-0.5">
            <span className="text-[6px] font-black uppercase text-neutral-900 leading-none">OVER 15M</span>
            <span className="text-[5px] font-bold text-neutral-900 leading-none">COPIES</span>
          </div>
        </div>
      </>,
      "bg-[#0A2B4C] text-white",
      "border-[#051527]"
    );
  }

  if (titleLower.includes("think and grow rich")) {
    return render3DBook(
      <>
        <div className="text-center pt-1 z-10">
          <h4 className="font-serif font-extrabold text-sm sm:text-base tracking-widest text-amber-200 uppercase leading-snug">
            THINK AND<br />GROW RICH
          </h4>
          <span className="text-[8px] font-mono font-bold tracking-widest text-neutral-400 block mt-1">
            NAPOLEON HILL
          </span>
        </div>
        <div className="flex justify-center items-center py-2 z-10 text-amber-400">
          <span className="text-2xl">🔑</span>
        </div>
      </>,
      "bg-[#111111] text-white",
      "border-black"
    );
  }

  if (titleLower.includes("subtle art")) {
    return render3DBook(
      <>
        <div className="z-10">
          <h4 className="font-sans font-black text-sm sm:text-base uppercase leading-tight tracking-tight text-black">
            THE SUBTLE ART<br />OF NOT GIVING<br />A F*CK ⚡
          </h4>
          <p className="text-[8px] font-sans font-bold uppercase text-black/90 mt-1 leading-tight">
            A Counterintuitive Approach to Living a Good Life
          </p>
          <div className="h-0.5 w-8 bg-black mt-2" />
        </div>
        <div className="z-10 pt-1">
          <span className="text-[9px] font-sans font-black tracking-widest uppercase text-black">
            MARK MANSON
          </span>
        </div>
      </>,
      "bg-[#FF4F00] text-black",
      "border-[#CC3F00]"
    );
  }

  if (titleLower.includes("sapiens")) {
    return render3DBook(
      <>
        <div className="text-center z-10 pt-1">
          <span className="text-[8px] font-sans tracking-widest text-neutral-600 font-bold uppercase">
            YUVAL NOAH HARARI
          </span>
          <h4 className="font-serif font-black text-lg sm:text-xl text-neutral-900 tracking-wider mt-1 uppercase">
            SAPIENS
          </h4>
          <span className="text-[8px] font-serif italic text-neutral-600 block">
            A Brief History of Humankind
          </span>
        </div>
        <div className="flex justify-center items-end py-1 z-10">
          <span className="text-2xl">📜 🚶‍♂️</span>
        </div>
      </>,
      "bg-[#F6F3EB] text-neutral-900",
      "border-[#3F3B34]"
    );
  }

  if (titleLower.includes("psychology of money")) {
    return render3DBook(
      <>
        <div className="text-center z-10 pt-1">
          <h4 className="font-serif font-extrabold text-base sm:text-lg text-[#112A3E] leading-tight">
            The<br />Psychology<br />of<br />Money
          </h4>
        </div>
        <div className="flex justify-center items-center z-10 py-1 text-[#112A3E]">
          <span className="text-2xl">🧠 💰</span>
        </div>
        <div className="text-center z-10 pb-1">
          <span className="text-[9px] font-sans tracking-widest font-extrabold uppercase text-[#112A3E]">
            MORGAN HOUSEL
          </span>
        </div>
      </>,
      "bg-[#D8E5ED] text-neutral-900",
      "border-[#2A4458]"
    );
  }

  if (titleLower.includes("rich dad poor dad")) {
    return render3DBook(
      <>
        <div className="z-10 pt-1">
          <h4 className="font-serif font-black text-base sm:text-lg leading-tight tracking-wider text-white">
            RICH<br />DAD<br />POOR<br />DAD
          </h4>
        </div>
        <div className="flex justify-end z-10">
          <span className="text-xl">🌇 📈</span>
        </div>
        <div className="z-10 pb-1">
          <span className="text-[8px] font-mono font-bold tracking-widest text-amber-200 uppercase block">
            ROBERT T. KIYOSAKI
          </span>
        </div>
      </>,
      "bg-gradient-to-b from-[#3D144A] via-[#611F5A] to-[#D65A31] text-white",
      "border-[#22072B]"
    );
  }

  if (titleLower.includes("5 am club")) {
    return render3DBook(
      <>
        <div className="text-center z-10 pt-1">
          <span className="text-[8px] font-serif font-bold tracking-widest text-neutral-500 uppercase">
            The
          </span>
          <h4 className="font-serif font-black text-xl sm:text-2xl text-neutral-900 leading-tight">
            <span className="text-red-600 font-sans">5</span> AM
          </h4>
          <span className="font-serif font-extrabold text-xs tracking-widest text-neutral-900 block">
            CLUB
          </span>
        </div>
        <div className="flex justify-center items-center z-10 py-1 text-neutral-800">
          <span className="text-xl">☕ ⏰</span>
        </div>
        <div className="text-center z-10 pb-1">
          <span className="text-[8px] font-sans tracking-widest font-extrabold uppercase text-neutral-700">
            ROBIN SHARMA
          </span>
        </div>
      </>,
      "bg-white text-neutral-900",
      "border-neutral-800"
    );
  }

  if (titleLower.includes("ikigai")) {
    return render3DBook(
      <>
        <div className="text-center z-10 pt-1">
          <h4 className="font-serif font-black text-base sm:text-lg tracking-widest text-[#0D3B2E] uppercase">
            IKIGAI 🌸
          </h4>
          <p className="text-[8px] font-sans font-medium text-[#336659] mt-1">
            The Japanese Secret to a Long and Happy Life
          </p>
        </div>
        <div className="flex justify-center items-center z-10 py-1">
          <span className="text-xl">⛩️</span>
        </div>
        <div className="text-center z-10 pb-1">
          <span className="text-[8px] font-sans tracking-tight font-bold text-neutral-700 block line-clamp-1">
            HÉCTOR GARCÍA & FRANCESC MIRALLES
          </span>
        </div>
      </>,
      "bg-[#DBECE7] text-neutral-900",
      "border-[#1D4A3E]"
    );
  }

  if (titleLower.includes("deep work")) {
    return render3DBook(
      <>
        <div className="z-10 pt-1">
          <h4 className="font-sans font-black text-lg sm:text-xl leading-none tracking-tighter text-black uppercase">
            DEEP<br />WORK 💡
          </h4>
          <p className="text-[8px] font-sans font-extrabold uppercase text-black/90 mt-2 leading-tight">
            Rules for Focused Success in a Distracted World
          </p>
        </div>
        <div className="z-10 pb-1">
          <span className="text-[9px] font-sans font-black tracking-widest uppercase text-black">
            CAL NEWPORT
          </span>
        </div>
      </>,
      "bg-[#F5C518] text-black",
      "border-[#B89200]"
    );
  }

  return render3DBook(
    <>
      <div className="z-10">
        <span className={`text-[9px] uppercase font-bold tracking-wider opacity-90 block line-clamp-1 ${book.coverTextColor}`}>
          {book.author}
        </span>
      </div>
      <div className="z-10 my-auto py-1">
        <h4 className={`font-serif font-extrabold text-sm sm:text-base leading-tight line-clamp-3 ${book.coverTextColor}`}>
          {book.title}
        </h4>
        {book.accentColor && (
          <div className="h-0.5 w-8 mt-1.5 rounded-full" style={{ backgroundColor: book.accentColor }} />
        )}
      </div>
      <div className="z-10 pt-1 border-t border-current/15 flex items-center justify-between">
        <span className={`text-[8px] font-mono uppercase font-bold opacity-80 ${book.coverTextColor}`}>
          Xintral Books
        </span>
        <span className={`text-[8px] font-sans font-semibold opacity-80 ${book.coverTextColor}`}>
          ★ {book.rating}
        </span>
      </div>
    </>,
    book.coverBg,
    "border-black/40"
  );
}

export default function BestSellersView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Books");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("popularity");
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const [gridCols, setGridCols] = useState<4 | 5>(4);
  const [selectedBookModal, setSelectedBookModal] = useState<BookItem | null>(null);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredBooks = useMemo(() => {
    let result = BESTSELLER_BOOKS;

    if (selectedCategory !== "All Books") {
      result = result.filter((book) => book.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleWhatsAppOrder = (book: BookItem) => {
    const message = encodeURIComponent(
      `Hello Xintral Books! I want to order the bestseller:\n📖 *${book.title}*\n✍️ Author: ${book.author}\n💰 Price: Rs. ${book.price.toLocaleString()}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="relative min-h-screen bg-[url('/assets/bg.png')] bg-fixed bg-cover bg-center bg-no-repeat font-sans">
      <div className="absolute inset-0 bg-white/92 pointer-events-none z-0" aria-hidden="true" />

      <div className="relative z-10">
        {/* 1. Best Sellers Hero Section with bestsell.png Background */}
        <section className="relative w-full overflow-hidden bg-[#FAF8F5]">
          <div className="relative w-full h-[320px] xs:h-[360px] sm:h-[400px] lg:h-[450px]">
            <Image
              src="/assets/bestsell.png"
              alt="Xintral Bestsellers"
              fill
              priority
              unoptimized
              className="object-cover object-right sm:object-center"
            />
          </div>

          <div
            className="absolute inset-0 bg-[#FAF8F5]/85 lg:bg-transparent z-[1] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-10 -mt-[320px] xs:-mt-[360px] sm:-mt-[400px] lg:-mt-[450px] h-[320px] xs:h-[360px] sm:h-[400px] lg:h-[450px] flex items-center">
            <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left space-y-2.5 sm:space-y-3">
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#9C7A4F] uppercase block">
                Bestseller Collection
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight">
                Top 12 Bestsellers of 2026
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 font-medium leading-relaxed max-w-lg">
                Discover Pakistan’s most-read and highest-rated books — handpicked for passionate readers.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Search & Filter Bar */}
        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-8 sm:pb-12">
          <div className="relative z-30 -mt-7 sm:-mt-9 lg:-mt-11 w-full bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-neutral-200/90 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.12),0_8px_20px_rgba(156,122,79,0.08)] p-4 sm:p-5 lg:p-6 mb-10 sm:mb-14 hover:shadow-[0_25px_60px_-15px_rgba(156,122,79,0.18)] transition-all duration-300">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3.5 sm:gap-4">
              <div className="relative flex-1 flex items-center bg-[#FAFAFA] rounded-xl border border-neutral-200 focus-within:border-[#9C7A4F] focus-within:ring-2 focus-within:ring-[#9C7A4F]/20 transition-all p-1.5">
                <Search size={20} className="text-neutral-400 ml-3.5 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search top bestsellers by title, author or genre..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base text-neutral-800 placeholder:text-neutral-400 outline-none font-medium"
                />
                <button
                  type="button"
                  className="shrink-0 bg-gradient-to-r from-[#9C7A4F] to-[#8A6A41] hover:from-[#8A6A41] hover:to-[#785A35] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-[0_4px_16px_rgba(156,122,79,0.3)] hover:shadow-[0_6px_22px_rgba(156,122,79,0.45)] hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Search
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-neutral-200 hover:border-[#9C7A4F] rounded-xl px-2.5 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-sm font-semibold text-neutral-800 outline-none focus:border-[#9C7A4F] cursor-pointer transition-colors truncate"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-neutral-200 hover:border-[#9C7A4F] rounded-xl px-2.5 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-sm font-semibold text-neutral-800 outline-none focus:border-[#9C7A4F] cursor-pointer transition-colors truncate"
                >
                  <option value="popularity">Sort by: Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Sort by: Rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* 2.5 Horizontal Scrollable Category Filter Pills Bar (Matching Reference Screenshot) */}
          <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] py-1 mb-6 sm:mb-8 scroll-smooth">
            <div className="flex items-center gap-3 min-w-max px-0.5">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-all duration-200 shrink-0 text-left cursor-pointer ${
                      isActive
                        ? "bg-[#FDF9F3] border-[#E8D4BE] shadow-[0_2px_10px_rgba(156,122,79,0.08)]"
                        : "bg-white/95 border-neutral-200/90 hover:bg-neutral-50 hover:border-neutral-300"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-xl flex items-center justify-center shrink-0 ${
                        isActive ? "text-[#9C7A4F] bg-[#9C7A4F]/12" : "text-neutral-700 bg-neutral-100"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <span
                      className={`text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap pr-1 ${
                        isActive ? "text-neutral-900" : "text-neutral-800"
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Main Grid Layout */}
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
            {/* Sidebar */}
            <aside className="w-full lg:w-72 shrink-0 space-y-6 lg:sticky lg:top-24">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-neutral-200/90 p-5 shadow-[0_6px_25px_rgba(0,0,0,0.04)]">
                <div className="pb-3 mb-3 border-b border-neutral-100">
                  <h3 className="text-xs font-bold text-neutral-800 tracking-wider uppercase font-sans">
                    CATEGORIES
                  </h3>
                </div>

                <ul className="space-y-1">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = selectedCategory === cat.id;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? "bg-[#9C7A4F] text-white font-bold shadow-[0_4px_14px_rgba(156,122,79,0.25)]"
                              : "text-neutral-700 hover:bg-[#FAF5EE] hover:text-neutral-900"
                          }`}
                        >
                          <Icon size={16} className={isActive ? "text-white" : "text-[#9C7A4F]"} />
                          <span>{cat.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Sidebar Help Card */}
              <div className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FAF5EE] to-[#F3EDE2] rounded-[28px] border border-[#EADBCC] p-6 sm:p-7 text-center shadow-[0_12px_35px_-5px_rgba(140,100,56,0.12)] space-y-3.5 group">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#F3EBE1] border border-[#E5D7C5] shadow-[0_2px_8px_rgba(140,100,56,0.12)] flex items-center justify-center text-[#8C6438] relative z-10">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>

                <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#2C2014] tracking-tight relative z-10">
                  Can’t Find Your Book?
                </h4>

                <div className="flex items-center justify-center gap-2 my-2.5 relative z-10">
                  <div className="w-10 h-[1px] bg-[#D8C7B5]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8C6438]" />
                  <div className="w-10 h-[1px] bg-[#D8C7B5]" />
                </div>

                <p className="text-xs sm:text-sm text-[#6B5744] font-medium leading-relaxed max-w-xs mx-auto relative z-10">
                  Tell us the book you’re looking for – we’ll find it for you.
                </p>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Xintral%20Books,%20I%20am%20looking%20for%20a%20bestseller.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#966B3D] via-[#8C6438] to-[#78532D] hover:from-[#885F33] hover:to-[#6A4726] text-white py-3 px-5 rounded-2xl text-xs sm:text-sm font-bold shadow-[0_6px_20px_rgba(140,100,56,0.3)] hover:shadow-[0_8px_25px_rgba(140,100,56,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all relative z-10"
                >
                  <MessageCircle size={18} />
                  <span>Message on WhatsApp</span>
                </a>

                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-[#6B5744] pt-1 relative z-10">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                  <span>Usually replies within 2 hours</span>
                </div>
              </div>
            </aside>

            {/* Right Main Grid */}
            <main className="flex-1 w-full space-y-6">
              {/* Top Info Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200/80 px-1 py-1">
                <p className="text-xs sm:text-sm text-neutral-600 font-medium">
                  Showing <span className="font-bold text-neutral-900">{filteredBooks.length}</span> Bestseller Books
                </p>

                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm p-1 rounded-xl border border-neutral-200/90 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setGridCols(4)}
                    title="Vertical Grid View"
                    aria-label="Vertical Grid View"
                    className={`p-1.5 rounded-lg transition-all ${
                      gridCols === 4
                        ? "bg-[#9C7A4F] text-white shadow-sm"
                        : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
                    }`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="2" y="4" width="4" height="16" rx="1" />
                      <rect x="7.33" y="4" width="4" height="16" rx="1" />
                      <rect x="12.66" y="4" width="4" height="16" rx="1" />
                      <rect x="18" y="4" width="4" height="16" rx="1" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGridCols(5)}
                    title="VIP Horizontal Card View"
                    aria-label="VIP Horizontal Card View"
                    className={`p-1.5 rounded-lg transition-all ${
                      gridCols === 5
                        ? "bg-[#9C7A4F] text-white shadow-sm"
                        : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
                    }`}
                  >
                    <svg width="20" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="1" y="4" width="3.4" height="16" rx="0.8" />
                      <rect x="5.6" y="4" width="3.4" height="16" rx="0.8" />
                      <rect x="10.2" y="4" width="3.4" height="16" rx="0.8" />
                      <rect x="14.8" y="4" width="3.4" height="16" rx="0.8" />
                      <rect x="19.4" y="4" width="3.4" height="16" rx="0.8" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Books Content */}
              {filteredBooks.length === 0 ? (
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-neutral-200 p-12 text-center space-y-4">
                  <p className="text-base text-neutral-600">No bestseller books found matching your criteria.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All Books");
                      setSearchQuery("");
                      setSortBy("popularity");
                    }}
                    className="bg-[#9C7A4F] text-white px-5 py-2.5 rounded-xl text-xs font-semibold"
                  >
                    Reset Search
                  </button>
                </div>
              ) : gridCols === 5 ? (
                /* VIP HORIZONTAL CARD VIEW (No Text Cutoff, Compact Neat Card Height/Width) */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
                  {filteredBooks.map((book) => {
                    const isWishlisted = !!wishlist[book.id];

                    return (
                      <div
                        key={book.id}
                        className="group bg-white/95 backdrop-blur-sm rounded-2xl border border-neutral-200/90 shadow-[0_6px_20px_rgba(0,0,0,0.05),0_2px_8px_rgba(156,122,79,0.04)] hover:shadow-[0_12px_30px_rgba(156,122,79,0.15)] hover:-translate-y-1 hover:border-[#9C7A4F]/40 transition-all duration-300 p-3.5 sm:p-4 flex items-stretch gap-3.5 sm:gap-4 overflow-hidden min-h-[160px] sm:min-h-[175px]"
                      >
                        <div
                          onClick={() => setSelectedBookModal(book)}
                          className="relative w-28 xs:w-32 sm:w-36 aspect-[3/4] shrink-0 bg-transparent p-0.5 flex items-center justify-center cursor-pointer rounded-xl overflow-hidden shadow-sm"
                        >
                          <BookCoverArtwork book={book} />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-0.5 space-y-2">
                          <div className="space-y-0.5">
                            <div className="flex items-start justify-between gap-1.5">
                              <h3
                                title={book.title}
                                onClick={() => setSelectedBookModal(book)}
                                className="font-serif font-bold text-sm sm:text-base text-neutral-900 leading-snug group-hover:text-[#9C7A4F] transition-colors cursor-pointer"
                              >
                                {book.title}
                              </h3>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleWishlist(book.id);
                                }}
                                aria-label="Wishlist"
                                className="text-neutral-400 hover:text-red-500 transition-colors p-1 shrink-0 -mr-1 -mt-0.5"
                              >
                                <Heart
                                  size={18}
                                  className={isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-400"}
                                />
                              </button>
                            </div>

                            <p
                              onClick={() => setSelectedBookModal(book)}
                              className="text-xs text-neutral-500 font-medium cursor-pointer"
                            >
                              {book.author}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 py-0.5">
                            <div className="font-serif font-bold text-base sm:text-lg text-[#9C7A4F]">
                              Rs. {book.price.toLocaleString()}
                            </div>
                            <div className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span>In Stock</span>
                            </div>
                          </div>

                          <div className="pt-0.5 mt-auto">
                            <button
                              type="button"
                              onClick={() => handleWhatsAppOrder(book)}
                              className="w-full border border-[#9C7A4F]/80 text-[#9C7A4F] hover:bg-[#9C7A4F] hover:text-white bg-transparent py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95"
                            >
                              <MessageCircle size={15} />
                              <span>Order on WhatsApp</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* VERTICAL GRID VIEW */
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {filteredBooks.map((book) => {
                    const isWishlisted = !!wishlist[book.id];

                    return (
                      <div
                        key={book.id}
                        className="group bg-white/95 backdrop-blur-sm rounded-2xl border border-neutral-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.06),0_2px_8px_rgba(156,122,79,0.06)] hover:shadow-[0_20px_45px_-10px_rgba(156,122,79,0.22),0_8px_20px_-4px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 hover:border-[#9C7A4F]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden p-3 sm:p-4"
                      >
                        {/* Top Book Cover Wrapper — Full Bleed Image Area */}
                        <div
                          onClick={() => setSelectedBookModal(book)}
                          className="relative w-full aspect-[3/4] rounded-xl overflow-hidden cursor-pointer bg-neutral-100 shadow-sm"
                        >
                          <BookCoverArtwork book={book} />

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(book.id);
                            }}
                            aria-label="Wishlist"
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md border border-neutral-200/80 flex items-center justify-center text-neutral-600 hover:text-red-500 hover:scale-110 transition-all shadow-[0_4px_12px_rgba(0,0,0,0.12)] z-20"
                          >
                            <Heart
                              size={15}
                              className={isWishlisted ? "fill-red-500 text-red-500" : ""}
                            />
                          </button>
                        </div>

                        <div className="mt-3 flex-1 flex flex-col justify-between space-y-2">
                          <div className="cursor-pointer" onClick={() => setSelectedBookModal(book)}>
                            <h3
                              title={book.title}
                              className="font-serif font-bold text-xs sm:text-sm text-neutral-900 line-clamp-2 min-h-[40px] leading-tight group-hover:text-[#9C7A4F] transition-colors"
                            >
                              {book.title}
                            </h3>
                            <p className="text-[11px] text-neutral-500 mt-1 line-clamp-1">{book.author}</p>
                          </div>

                          <div className="pt-2 border-t border-neutral-100 space-y-2">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-xs sm:text-sm text-[#9C7A4F]">
                                Rs. {book.price.toLocaleString()}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full shrink-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                In Stock
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleWhatsAppOrder(book)}
                              className="w-full bg-gradient-to-r from-[#9C7A4F] to-[#8A6A41] hover:from-[#8A6A41] hover:to-[#785A35] text-white py-2 px-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all shadow-[0_4px_14px_rgba(156,122,79,0.28)] hover:shadow-[0_6px_20px_rgba(156,122,79,0.4)] hover:-translate-y-0.5 active:scale-95"
                            >
                              <MessageCircle size={14} />
                              Order on WhatsApp
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </main>
          </div>
        </section>

        {/* 4. Why Choose Xintral Books (3D Icons) */}
        <WhyChooseYBJ />

        {/* 5. Product Detail Quick View Modal Popup */}
        <ProductDetailModal
          book={selectedBookModal}
          onClose={() => setSelectedBookModal(null)}
          renderBookCover={(b) => <BookCoverArtwork book={b} />}
        />
      </div>
    </div>
  );
}
