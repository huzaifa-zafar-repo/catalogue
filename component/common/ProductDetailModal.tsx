"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, Star, ShieldCheck, MessageCircle, CheckCircle2 } from "lucide-react";

export interface BookModalItem {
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
  description?: string;
  reviewsCount?: number;
}

interface ProductDetailModalProps {
  book: BookModalItem | null;
  onClose: () => void;
  renderBookCover: (book: BookModalItem) => React.ReactNode;
}

const DEFAULT_DESCRIPTIONS: Record<string, string> = {
  "Atomic Habits":
    "Atomic Habits offers a proven framework for building good habits, breaking bad ones, and mastering the tiny behaviors that lead to remarkable results.",
  "How to Win Friends & Influence People":
    "A timeless bestseller offering practical advice on how to communicate effectively, build lasting relationships, and influence others positively.",
  "Think and Grow Rich":
    "Napoleon Hill's landmark masterpiece on personal achievement, financial success, and turning ambition into wealth.",
  "The Subtle Art of Not Giving a F*ck":
    "A counterintuitive approach to living a good life that shows how to embrace struggles and focus on what truly matters.",
  "Sapiens: A Brief History of Humankind":
    "Yuval Noah Harari explores the groundbreaking history of humanity from early ancestors to modern civilization.",
  "The Psychology of Money":
    "Timeless lessons on wealth, greed, and happiness exploring how people think about money and financial success.",
  "Rich Dad Poor Dad":
    "Robert Kiyosaki explodes the myth that you need to earn a high income to become rich and teaches financial literacy.",
  "The 5 AM Club":
    "Robin Sharma reveals the revolutionary morning routine that has helped his clients maximize productivity and peaceful living.",
  IKIGAI:
    "Discover the Japanese secret to a long, happy, and meaningful life through purpose, balance, and mindfulness.",
  "Deep Work: Rules for Focused Success":
    "Cal Newport demonstrates how cultivating intense focus can lead to extraordinary achievement in a distracted world.",
};

const WHATSAPP_NUMBER = "923120031236";

export default function ProductDetailModal({
  book,
  onClose,
  renderBookCover,
}: ProductDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!book) return null;

  const description =
    book.description ||
    DEFAULT_DESCRIPTIONS[book.title] ||
    `${book.title} by ${book.author} is a highly recommended bestseller offering deep insights, captivating storytelling, and valuable knowledge for readers of all ages.`;

  const reviewsCount = book.reviewsCount || Math.floor(book.rating * 2450 + 100);

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hello Xintral Books! I want to order the book:\n📖 *${book.title}*\n✍️ Author: ${book.author}\n💰 Price: Rs. ${book.price.toLocaleString()}\nCategory: ${book.category}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      {/* Click outside to close */}
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main Modal Box — Split 2 Columns */}
      <div className="relative w-full max-w-4xl bg-white rounded-[28px] sm:rounded-[32px] border border-neutral-200/90 shadow-[0_25px_70px_rgba(0,0,0,0.35)] overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]">
        {/* Floating Close Button X */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 shadow-md flex items-center justify-center text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 hover:scale-105 transition-all z-30"
        >
          <X size={20} />
        </button>

        {/* Left Column: Custom bookbg.png Background Showcase */}
        <div className="relative w-full md:w-1/2 p-6 sm:p-10 flex items-center justify-center overflow-hidden min-h-[320px] sm:min-h-[400px] md:min-h-[460px] shrink-0 bg-[#F5EFE6]">
          {/* Background Image bookbg.png */}
          <Image
            src="/assets/bookbg.png"
            alt="Book Background"
            fill
            priority
            unoptimized
            className="object-cover object-center"
          />

          {/* 3D Standing Book Cover Artwork */}
          <div className="relative z-10 w-36 xs:w-44 sm:w-52 aspect-[3/4] transition-transform duration-300 hover:scale-105 filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.35)]">
            {renderBookCover(book)}
          </div>
        </div>

        {/* Right Column: Product Metadata & Actions */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 lg:p-10 bg-white flex flex-col justify-between overflow-y-auto space-y-4 sm:space-y-6">
          <div className="space-y-3 sm:space-y-4">
            {/* Simple Clean Bestseller Badge */}
            <span className="text-xs font-bold tracking-widest text-[#9C7A4F] uppercase font-sans block">
              Best Seller
            </span>

            {/* Book Title */}
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-neutral-900 leading-tight tracking-tight">
              {book.title}
            </h2>

            {/* Author Name */}
            <div className="flex items-center gap-1.5 text-sm sm:text-base font-medium text-neutral-600">
              <span>{book.author}</span>
              <CheckCircle2 size={16} className="text-[#8C6438] fill-[#8C6438]/15" />
            </div>

            {/* Rating Stars & Reviews Count */}
            <div className="flex items-center gap-2 pt-0.5">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-neutral-700">
                ({book.rating})
              </span>
              <span className="text-neutral-300">•</span>
              <span className="text-xs sm:text-sm text-neutral-500 font-medium">
                {reviewsCount.toLocaleString()} Reviews
              </span>
            </div>

            {/* Description Summary */}
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans pt-1">
              {description}
            </p>
          </div>

          {/* Price & Actions Section */}
          <div className="space-y-4 pt-4 border-t border-neutral-100">
            {/* Price & Stock */}
            <div className="flex items-center justify-between">
              <div className="font-serif font-bold text-2xl sm:text-3xl text-neutral-900">
                Rs. {book.price.toLocaleString()}
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>In Stock</span>
              </div>
            </div>

            {/* WhatsApp Order Button */}
            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="w-full bg-gradient-to-r from-[#966B3D] via-[#8C6438] to-[#78532D] hover:from-[#885F33] hover:to-[#6A4726] text-white py-3.5 px-6 rounded-2xl text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 shadow-[0_8px_25px_rgba(140,100,56,0.35)] hover:shadow-[0_12px_30px_rgba(140,100,56,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              <MessageCircle size={20} />
              <span>Order on WhatsApp</span>
            </button>

            {/* Guarantee Badge */}
            <div className="flex items-center justify-center gap-2 text-xs font-medium text-neutral-500 text-center pt-1">
              <ShieldCheck size={16} className="text-[#8C6438]" />
              <span>100% Original Book</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
