"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import WhyChooseYBJ from "../home/WhyChooseYBJ";
import ProductDetailModal from "../common/ProductDetailModal";
import {
  Search,
  SlidersHorizontal,
  Heart,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  Headphones,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
  BookText,
  School,
  FileSpreadsheet,
  Smile,
  Grid,
  List,
  Crown,
  Check,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = "923120031236";

export interface BookItem {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  inStock: boolean;
  coverBg: string;
  coverTextColor: string;
  accentColor?: string;
  badge?: string;
  image?: string;
}

// 60 Rich, Authentic Book Items
export const ALL_BOOKS: BookItem[] = [
  {
    id: "1",
    title: "Atomic Habits",
    author: "James Clear",
    price: 1450,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#F4F0EA]",
    coverTextColor: "text-neutral-900",
    accentColor: "#9C7A4F",
    badge: "Bestseller",
  },
  {
    id: "2",
    title: "How to Win Friends & Influence People",
    author: "Dale Carnegie",
    price: 950,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#0A2B4C]",
    coverTextColor: "text-white",
    accentColor: "#EAB308",
    badge: "Top Pick",
  },
  {
    id: "3",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 950,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#111111]",
    coverTextColor: "text-white",
    accentColor: "#D4AF37",
  },
  {
    id: "4",
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    price: 1400,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#FF4F00]",
    coverTextColor: "text-black",
    accentColor: "#000000",
  },
  {
    id: "5",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    price: 1800,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#F6F3EB]",
    coverTextColor: "text-neutral-900",
    accentColor: "#BE123C",
  },
  {
    id: "6",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 1650,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#D8E5ED]",
    coverTextColor: "text-neutral-900",
    accentColor: "#0F766E",
    badge: "Trending",
  },
  {
    id: "7",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    price: 1350,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-gradient-to-b from-[#3D144A] via-[#611F5A] to-[#D65A31]",
    coverTextColor: "text-white",
    accentColor: "#F59E0B",
  },
  {
    id: "8",
    title: "The 5 AM Club",
    author: "Robin Sharma",
    price: 1350,
    category: "Novels",
    rating: 4.6,
    inStock: true,
    coverBg: "bg-white",
    coverTextColor: "text-neutral-900",
    accentColor: "#DC2626",
  },
  {
    id: "9",
    title: "IKIGAI: The Japanese Secret",
    author: "Héctor García & Francesc Miralles",
    price: 1250,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#DBECE7]",
    coverTextColor: "text-neutral-900",
    accentColor: "#0284C7",
  },
  {
    id: "10",
    title: "Deep Work: Rules for Focused Success",
    author: "Cal Newport",
    price: 1250,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#F5C518]",
    coverTextColor: "text-neutral-900",
    accentColor: "#000000",
  },
  {
    id: "11",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    price: 1350,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#0A2342]",
    coverTextColor: "text-white",
    accentColor: "#60A5FA",
  },
  {
    id: "12",
    title: "Who Moved My Cheese?",
    author: "Dr. Spencer Johnson",
    price: 990,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#F8F8F8]",
    coverTextColor: "text-neutral-900",
    accentColor: "#EF4444",
  },
  {
    id: "13",
    title: "Oxford Primary English Dictionary",
    author: "Oxford University Press",
    price: 850,
    category: "School Books",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#1E40AF]",
    coverTextColor: "text-white",
    accentColor: "#FBBF24",
  },
  {
    id: "14",
    title: "FSc Chemistry Part 1 Textbook",
    author: "Punjab Textbook Board",
    price: 650,
    category: "School Books",
    rating: 4.5,
    inStock: true,
    coverBg: "bg-[#065F46]",
    coverTextColor: "text-white",
    accentColor: "#34D399",
  },
  {
    id: "15",
    title: "FSc Physics Part 2 Textbook",
    author: "Punjab Textbook Board",
    price: 720,
    category: "School Books",
    rating: 4.6,
    inStock: true,
    coverBg: "bg-[#991B1B]",
    coverTextColor: "text-white",
    accentColor: "#FCA5A5",
  },
  {
    id: "16",
    title: "Matric Biology Guide 10th Class",
    author: "Caravan Book House",
    price: 580,
    category: "School Books",
    rating: 4.4,
    inStock: true,
    coverBg: "bg-[#047857]",
    coverTextColor: "text-white",
    accentColor: "#A7F3D0",
  },
  {
    id: "17",
    title: "Principles of Accounting 11th Ed",
    author: "M. Arif & Sohail Afzal",
    price: 1100,
    category: "University Books",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#1F2937]",
    coverTextColor: "text-white",
    accentColor: "#9CA3AF",
  },
  {
    id: "18",
    title: "Calculus & Analytical Geometry",
    author: "George B. Thomas & Ross L. Finney",
    price: 2400,
    category: "University Books",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#3730A3]",
    coverTextColor: "text-white",
    accentColor: "#C7D2FE",
  },
  {
    id: "19",
    title: "Introduction to Algorithms (CLRS)",
    author: "Cormen, Leiserson, Rivest, Stein",
    price: 3200,
    category: "University Books",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#111827]",
    coverTextColor: "text-white",
    accentColor: "#60A5FA",
  },
  {
    id: "20",
    title: "Organic Chemistry 8th Edition",
    author: "Paula Yurkanis Bruice",
    price: 2850,
    category: "University Books",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#047857]",
    coverTextColor: "text-white",
    accentColor: "#6EE7B7",
  },
  {
    id: "21",
    title: "Ar-Raheeq Al-Makhtum (Sealed Nectar)",
    author: "Safiur Rahman Mubarakpuri",
    price: 1850,
    category: "Islamic Books",
    rating: 5.0,
    inStock: true,
    coverBg: "bg-[#064E3B]",
    coverTextColor: "text-amber-300",
    accentColor: "#F59E0B",
    badge: "Must Read",
  },
  {
    id: "22",
    title: "Seerat-un-Nabi (PBUH) Volume 1",
    author: "Allama Shibli Nomani & Sulaiman Nadvi",
    price: 2200,
    category: "Islamic Books",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#78350F]",
    coverTextColor: "text-amber-100",
    accentColor: "#FDE68A",
  },
  {
    id: "23",
    title: "Stories of the Prophets (Qisas Al-Anbiya)",
    author: "Ibn Kathir",
    price: 1650,
    category: "Islamic Books",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#1E3A8A]",
    coverTextColor: "text-amber-200",
    accentColor: "#93C5FD",
  },
  {
    id: "24",
    title: "Fortress of the Muslim (Hisnul Muslim)",
    author: "Sa'id bin Ali bin Wahf Al-Qahtani",
    price: 450,
    category: "Islamic Books",
    rating: 5.0,
    inStock: true,
    coverBg: "bg-[#047857]",
    coverTextColor: "text-white",
    accentColor: "#FCD34D",
  },
  {
    id: "25",
    title: "CSS General Science & Ability",
    author: "Mian Shafiq",
    price: 1950,
    category: "Competitive Exams",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#1E293B]",
    coverTextColor: "text-white",
    accentColor: "#38BDF8",
    badge: "CSS Guide",
  },
  {
    id: "26",
    title: "CSS Pakistan Affairs Comprehensive",
    author: "Ikram Rabbani",
    price: 1850,
    category: "Competitive Exams",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#0F5132]",
    coverTextColor: "text-white",
    accentColor: "#F8FAFC",
  },
  {
    id: "27",
    title: "MDCAT Physics Practice Book",
    author: "KIPS Entry Test Series",
    price: 2100,
    category: "Competitive Exams",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#991B1B]",
    coverTextColor: "text-white",
    accentColor: "#FDE047",
  },
  {
    id: "28",
    title: "ECAT Mathematics Preparation Book",
    author: "KIPS Prep Series",
    price: 1980,
    category: "Competitive Exams",
    rating: 4.6,
    inStock: true,
    coverBg: "bg-[#1E40AF]",
    coverTextColor: "text-white",
    accentColor: "#93C5FD",
  },
  {
    id: "29",
    title: "Harry Potter & Sorcerer's Stone",
    author: "J.K. Rowling",
    price: 1550,
    category: "Children Books",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#701A75]",
    coverTextColor: "text-amber-200",
    accentColor: "#FACC15",
  },
  {
    id: "30",
    title: "The Little Prince (Illustrated)",
    author: "Antoine de Saint-Exupéry",
    price: 850,
    category: "Children Books",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#0284C7]",
    coverTextColor: "text-white",
    accentColor: "#FDE047",
  },
  {
    id: "31",
    title: "Diary of a Wimpy Kid: Cabin Fever",
    author: "Jeff Kinney",
    price: 1150,
    category: "Children Books",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#EA580C]",
    coverTextColor: "text-white",
    accentColor: "#FFFFFF",
  },
  {
    id: "32",
    title: "Matilda (Special Edition)",
    author: "Roald Dahl",
    price: 1050,
    category: "Children Books",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#2563EB]",
    coverTextColor: "text-white",
    accentColor: "#F472B6",
  },
  {
    id: "33",
    title: "Premium A5 Executive Notebook 200P",
    author: "Xintral Stationers",
    price: 480,
    category: "Stationery",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#27272A]",
    coverTextColor: "text-amber-400",
    accentColor: "#D4AF37",
  },
  {
    id: "34",
    title: "Gel Ink Rollerball Pen Set (10 Pcs)",
    author: "Xintral Stationers",
    price: 380,
    category: "Stationery",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#0284C7]",
    coverTextColor: "text-white",
    accentColor: "#E0F2FE",
  },
  {
    id: "35",
    title: "Pastel Highlighters Pack of 6",
    author: "Xintral Stationers",
    price: 650,
    category: "Stationery",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#F472B6]",
    coverTextColor: "text-neutral-900",
    accentColor: "#FDE047",
  },
  {
    id: "36",
    title: "Mathematical Geometry Instrument Box",
    author: "Xintral Stationers",
    price: 550,
    category: "Stationery",
    rating: 4.6,
    inStock: true,
    coverBg: "bg-[#475569]",
    coverTextColor: "text-white",
    accentColor: "#94A3B8",
  },
  {
    id: "37",
    title: "48 Laws of Power",
    author: "Robert Greene",
    price: 2100,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#000000]",
    coverTextColor: "text-red-600",
    accentColor: "#DC2626",
    badge: "Top Rated",
  },
  {
    id: "38",
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 1100,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#D97706]",
    coverTextColor: "text-white",
    accentColor: "#FEF3C7",
  },
  {
    id: "39",
    title: "Can't Hurt Me: Master Your Mind",
    author: "David Goggins",
    price: 1750,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#18181B]",
    coverTextColor: "text-white",
    accentColor: "#EF4444",
  },
  {
    id: "40",
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    price: 1200,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#334155]",
    coverTextColor: "text-white",
    accentColor: "#CBD5E1",
  },
  {
    id: "41",
    title: "Never Split the Difference",
    author: "Chris Voss",
    price: 1550,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#DC2626]",
    coverTextColor: "text-white",
    accentColor: "#000000",
  },
  {
    id: "42",
    title: "Start With Why",
    author: "Simon Sinek",
    price: 1400,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#2563EB]",
    coverTextColor: "text-white",
    accentColor: "#BFDBFE",
  },
  {
    id: "43",
    title: "Mindset: Psychology of Success",
    author: "Carol S. Dweck",
    price: 1300,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#7C3AED]",
    coverTextColor: "text-white",
    accentColor: "#DDD6FE",
  },
  {
    id: "44",
    title: "Zero to One",
    author: "Peter Thiel & Blake Masters",
    price: 1350,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#0F172A]",
    coverTextColor: "text-white",
    accentColor: "#38BDF8",
  },
  {
    id: "45",
    title: "Principles for Navigating Big Debts",
    author: "Ray Dalio",
    price: 2400,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#1E293B]",
    coverTextColor: "text-amber-200",
    accentColor: "#F59E0B",
  },
  {
    id: "46",
    title: "The Intelligent Investor",
    author: "Benjamin Graham",
    price: 2450,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#064E3B]",
    coverTextColor: "text-amber-100",
    accentColor: "#FCD34D",
  },
  {
    id: "47",
    title: "Ego is the Enemy",
    author: "Ryan Holiday",
    price: 1450,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#991B1B]",
    coverTextColor: "text-white",
    accentColor: "#FCA5A5",
  },
  {
    id: "48",
    title: "The Obstacle is the Way",
    author: "Ryan Holiday",
    price: 1400,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#0369A1]",
    coverTextColor: "text-white",
    accentColor: "#BAE6FD",
  },
  {
    id: "49",
    title: "Clean Code: Handbook of Agile",
    author: "Robert C. Martin",
    price: 2900,
    category: "University Books",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#0F172A]",
    coverTextColor: "text-cyan-400",
    accentColor: "#22D3EE",
  },
  {
    id: "50",
    title: "Python Crash Course 3rd Ed",
    author: "Eric Matthes",
    price: 2600,
    category: "University Books",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#1E3A8A]",
    coverTextColor: "text-amber-300",
    accentColor: "#FDE047",
  },
  {
    id: "51",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 1250,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#B45309]",
    coverTextColor: "text-white",
    accentColor: "#FEF3C7",
  },
  {
    id: "52",
    title: "1984 (Special Edition)",
    author: "George Orwell",
    price: 1100,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#18181B]",
    coverTextColor: "text-red-500",
    accentColor: "#EF4444",
  },
  {
    id: "53",
    title: "Great Expectations",
    author: "Charles Dickens",
    price: 1200,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#365314]",
    coverTextColor: "text-white",
    accentColor: "#BEF264",
  },
  {
    id: "54",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 1150,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#831843]",
    coverTextColor: "text-pink-100",
    accentColor: "#FBCFE8",
  },
  {
    id: "55",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 1050,
    category: "Novels",
    rating: 4.7,
    inStock: true,
    coverBg: "bg-[#1E1B4B]",
    coverTextColor: "text-amber-300",
    accentColor: "#FDE047",
  },
  {
    id: "56",
    title: "The Art of War",
    author: "Sun Tzu",
    price: 950,
    category: "Others",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#7F1D1D]",
    coverTextColor: "text-amber-200",
    accentColor: "#FCD34D",
  },
  {
    id: "57",
    title: "Guns, Germs, and Steel",
    author: "Jared Diamond",
    price: 1850,
    category: "Others",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#374151]",
    coverTextColor: "text-white",
    accentColor: "#E5E7EB",
  },
  {
    id: "58",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    price: 1950,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-white",
    coverTextColor: "text-neutral-900",
    accentColor: "#2563EB",
  },
  {
    id: "59",
    title: "Shoe Dog: Memoir of Nike",
    author: "Phil Knight",
    price: 1600,
    category: "Novels",
    rating: 4.9,
    inStock: true,
    coverBg: "bg-[#EA580C]",
    coverTextColor: "text-white",
    accentColor: "#000000",
  },
  {
    id: "60",
    title: "Extreme Ownership",
    author: "Jocko Willink & Leif Babin",
    price: 1650,
    category: "Novels",
    rating: 4.8,
    inStock: true,
    coverBg: "bg-[#09090B]",
    coverTextColor: "text-white",
    accentColor: "#71717A",
  },
];

const CATEGORIES = [
  { id: "All Books", label: "All Books", icon: BookOpen, count: 5120 },
  { id: "School Books", label: "School Books", icon: School, count: 1240 },
  { id: "University Books", label: "University Books", icon: GraduationCap, count: 980 },
  { id: "Novels", label: "Novels", icon: BookText, count: 1850 },
  { id: "Islamic Books", label: "Islamic Books", icon: Sparkles, count: 760 },
  { id: "Competitive Exams", label: "Competitive Exams", icon: FileSpreadsheet, count: 890 },
  { id: "Children Books", label: "Children Books", icon: Smile, count: 640 },
  { id: "Others", label: "Others", icon: Grid, count: 420 },
];

// Helper to render high quality 3D realistic book covers using real internet images for ALL books
function BookCoverArtwork({ book }: { book: BookItem }) {
  const titleLower = book.title.toLowerCase();

  // Complete Real Internet Cover Images Mapping by Open Library ISBN
  const realCoverImages: Record<string, string> = {
    // Novels & Self-Help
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
    "power of now": "https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg",
    "moved my cheese": "https://covers.openlibrary.org/b/isbn/9780399144462-L.jpg",
    "man's search": "https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg",
    "alchemist": "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
    "can't hurt me": "https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg",
    "zero to one": "https://covers.openlibrary.org/b/isbn/9780804139298-L.jpg",
    "educated": "https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg",
    "mockingbird": "https://covers.openlibrary.org/b/isbn/9780060935467-L.jpg",
    "1984": "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    "great gatsby": "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
    "pride and prejudice": "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
    "crime and punishment": "https://covers.openlibrary.org/b/isbn/9780140449136-L.jpg",
    "start with why": "https://covers.openlibrary.org/b/isbn/9781591846444-L.jpg",
    "mindset": "https://covers.openlibrary.org/b/isbn/9780345472328-L.jpg",
    "grit": "https://covers.openlibrary.org/b/isbn/9781501111105-L.jpg",
    "essentialism": "https://covers.openlibrary.org/b/isbn/9780804137386-L.jpg",
    "48 laws": "https://covers.openlibrary.org/b/isbn/9780140280197-L.jpg",
    "never split": "https://covers.openlibrary.org/b/isbn/9780062407801-L.jpg",
    "outliers": "https://covers.openlibrary.org/b/isbn/9780316017930-L.jpg",
    "intelligent investor": "https://covers.openlibrary.org/b/isbn/9780060555665-L.jpg",
    "lean startup": "https://covers.openlibrary.org/b/isbn/9780307887894-L.jpg",
    "clean code": "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    "design patterns": "https://covers.openlibrary.org/b/isbn/9780201633610-L.jpg",
    "algorithms": "https://covers.openlibrary.org/b/isbn/9780262033848-L.jpg",
    "pragmatic programmer": "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg",
    "shoe dog": "https://covers.openlibrary.org/b/isbn/9781501135910-L.jpg",
    "extreme ownership": "https://covers.openlibrary.org/b/isbn/9781250067050-L.jpg",

    // School Books
    "physics": "https://covers.openlibrary.org/b/isbn/9780131359338-L.jpg",
    "chemistry": "https://covers.openlibrary.org/b/isbn/9780078021510-L.jpg",
    "biology": "https://covers.openlibrary.org/b/isbn/9780321775658-L.jpg",
    "mathematics": "https://covers.openlibrary.org/b/isbn/9780133281149-L.jpg",
    "grammar": "https://covers.openlibrary.org/b/isbn/9780194308809-L.jpg",

    // University Books
    "oxford": "https://covers.openlibrary.org/b/isbn/9780194799003-L.jpg",
    "calculus": "https://covers.openlibrary.org/b/isbn/9780134438986-L.jpg",
    "organic chemistry": "https://covers.openlibrary.org/b/isbn/9780134042282-L.jpg",

    // Islamic Books
    "seerah": "https://covers.openlibrary.org/b/isbn/9789960899558-L.jpg",
    "fortress": "https://covers.openlibrary.org/b/isbn/9789960897257-L.jpg",
    "stories of the prophets": "https://covers.openlibrary.org/b/isbn/9789960892269-L.jpg",

    // Children Books
    "caterpillar": "https://covers.openlibrary.org/b/isbn/9780399226908-L.jpg",
    "harry potter": "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg",
    "matilda": "https://covers.openlibrary.org/b/isbn/9780142410370-L.jpg",
    "cat in the hat": "https://covers.openlibrary.org/b/isbn/9780394800011-L.jpg",
    "charlie": "https://covers.openlibrary.org/b/isbn/9780142410318-L.jpg",
    "atlas": "https://covers.openlibrary.org/b/isbn/9780199134212-L.jpg",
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
}
export default function CatalogueView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Books");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("popularity");
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const [gridCols, setGridCols] = useState<4 | 5>(4);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedBookModal, setSelectedBookModal] = useState<BookItem | null>(null);
  const itemsPerPage = 20;

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter & Sort books
  const filteredBooks = useMemo(() => {
    let result = ALL_BOOKS;

    // Filter by Category
    if (selectedCategory !== "All Books") {
      result = result.filter((book) => book.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.category.toLowerCase().includes(q)
      );
    }

    // Sort books
    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage) || 1;
  const currentBooks = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredBooks.slice(start, start + itemsPerPage);
  }, [filteredBooks, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 380, behavior: "smooth" });
    }
  };

  const handleWhatsAppOrder = (book: BookItem) => {
    const message = encodeURIComponent(
      `Hello Xintral Books! I want to order the book:\n📖 *${book.title}*\n✍️ Author: ${book.author}\n💰 Price: Rs. ${book.price.toLocaleString()}\nCategory: ${book.category}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="relative min-h-screen bg-[url('/assets/bg.png')] bg-fixed bg-cover bg-center bg-no-repeat font-sans">
      {/* Background Soft Overlay to dull/soften background image brightness like home page */}
      <div className="absolute inset-0 bg-white/92 pointer-events-none z-0" aria-hidden="true" />

      <div className="relative z-10 w-full">
        {/* 1. Header Hero Section (Compact Height & Creative Typography) */}
        <section className="relative w-full overflow-hidden h-[240px] xs:h-[270px] sm:h-[300px] lg:h-[340px] flex items-center bg-[#FAF8F5]">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/catlouge.png"
              alt="Catalogue Header"
              fill
              priority
              unoptimized
              className="object-cover object-right sm:object-center"
            />
          </div>

          {/* Soft veil for mobile & tablet text readability */}
          <div
            className="absolute inset-0 bg-[#FAF8F5]/85 lg:bg-transparent z-[1] pointer-events-none"
            aria-hidden="true"
          />

          {/* Text Container */}
          <div className="relative z-10 mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-10">
            <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left space-y-2 sm:space-y-2.5">
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#9C7A4F] uppercase block">
                Explore Xintral Collection
              </span>
              <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-900 tracking-tight leading-tight">
                Complete Book Catalogue
              </h1>
              <p className="text-sm sm:text-base text-neutral-700 font-medium leading-relaxed max-w-lg mx-auto lg:mx-0">
                Discover thousands of original books — from bestselling novels to academic textbooks & Islamic literature.
              </p>
            </div>
          </div>
        </section>

        {/* Main Section Wrapper with negative top margin so search bar overlaps hero & content */}
        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-8 sm:pb-12">
          {/* 2. Floating Overlapping Search / Filter Bar (Half on Hero, Half below) */}
          <div className="relative z-30 -mt-7 sm:-mt-9 lg:-mt-11 w-full bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-neutral-200/90 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.12),0_8px_20px_rgba(156,122,79,0.08)] p-4 sm:p-5 lg:p-6 mb-10 sm:mb-14 hover:shadow-[0_25px_60px_-15px_rgba(156,122,79,0.18)] transition-all duration-300">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3.5 sm:gap-4">
              {/* Search Input Box */}
              <div className="relative flex-1 flex items-center bg-[#FAFAFA] rounded-xl border border-neutral-200 focus-within:border-[#9C7A4F] focus-within:ring-2 focus-within:ring-[#9C7A4F]/20 transition-all p-1.5">
                <Search size={20} className="text-neutral-400 ml-3.5 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search books by title, author or keyword..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base text-neutral-800 placeholder:text-neutral-400 outline-none font-medium"
                />
                <button
                  type="button"
                  className="shrink-0 bg-gradient-to-r from-[#9C7A4F] to-[#8A6A41] hover:from-[#8A6A41] hover:to-[#785A35] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-[0_4px_16px_rgba(156,122,79,0.3)] hover:shadow-[0_6px_22px_rgba(156,122,79,0.45)] hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Search
                </button>
              </div>

              {/* Dropdown Filters — Side-by-side in 1 row on mobile */}
              <div className="grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-3">
                {/* Category Dropdown */}
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-[#FAFAFA] border border-neutral-200 hover:border-[#9C7A4F] rounded-xl px-2.5 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-sm font-semibold text-neutral-800 outline-none focus:border-[#9C7A4F] cursor-pointer transition-colors truncate"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>

                {/* Sort Dropdown */}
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
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setCurrentPage(1);
                    }}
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

          {/* 3. Main Grid Layout (Sidebar + Book Grid) */}
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
            {/* Left Sidebar - Categories & Cards */}
            <aside className="w-full lg:w-72 shrink-0 space-y-6 lg:sticky lg:top-24">
              {/* Clean & Elegant Categories Sidebar */}
              <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-neutral-200/90 p-5 shadow-[0_6px_25px_rgba(0,0,0,0.04)]">
                {/* Header Title */}
                <div className="pb-3 mb-3 border-b border-neutral-100">
                  <h3 className="text-xs font-bold text-neutral-800 tracking-wider uppercase font-sans">
                    CATEGORIES
                  </h3>
                </div>

                {/* Categories List */}
                <ul className="space-y-1">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = selectedCategory === cat.id;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat.id);
                            setCurrentPage(1);
                          }}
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



              {/* Sidebar WhatsApp Callout — Exact Match to Reference Screenshot */}
              <div className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FAF5EE] to-[#F3EDE2] rounded-[28px] border border-[#EADBCC] p-6 sm:p-7 text-center shadow-[0_12px_35px_-5px_rgba(140,100,56,0.12)] space-y-3.5 group">
                {/* Decorative Background Leaf & Book Watermarks */}
                <div className="absolute -left-4 top-4 text-[#8C6438] opacity-10 pointer-events-none">
                  <svg width="70" height="90" viewBox="0 0 100 120" fill="currentColor">
                    <path d="M50 0 C20 40 0 80 50 120 C100 80 80 40 50 0 Z" />
                  </svg>
                </div>
                <div className="absolute -right-6 -bottom-6 text-[#8C6438] opacity-15 pointer-events-none">
                  <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="20" y="20" width="60" height="40" rx="3" />
                    <rect x="25" y="30" width="60" height="40" rx="3" />
                    <rect x="30" y="40" width="60" height="40" rx="3" />
                  </svg>
                </div>

                {/* Top Opened Book Circle Badge */}
                <div className="w-14 h-14 mx-auto rounded-full bg-[#F3EBE1] border border-[#E5D7C5] shadow-[0_2px_8px_rgba(140,100,56,0.12)] flex items-center justify-center text-[#8C6438] relative z-10">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>

                {/* Heading */}
                <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#2C2014] tracking-tight relative z-10">
                  Can’t Find Your Book?
                </h4>

                {/* Center Dot Divider Line */}
                <div className="flex items-center justify-center gap-2 my-2.5 relative z-10">
                  <div className="w-10 h-[1px] bg-[#D8C7B5]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8C6438]" />
                  <div className="w-10 h-[1px] bg-[#D8C7B5]" />
                </div>

                {/* Subtitle Description */}
                <p className="text-xs sm:text-sm text-[#6B5744] font-medium leading-relaxed max-w-xs mx-auto relative z-10">
                  Tell us the book you’re looking for – we’ll find it for you.
                </p>

                {/* WhatsApp Button */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Xintral%20Books,%20I%20am%20looking%20for%20a%20book.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#966B3D] via-[#8C6438] to-[#78532D] hover:from-[#885F33] hover:to-[#6A4726] text-white py-3 px-5 rounded-2xl text-xs sm:text-sm font-bold shadow-[0_6px_20px_rgba(140,100,56,0.3)] hover:shadow-[0_8px_25px_rgba(140,100,56,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all relative z-10"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Message on WhatsApp</span>
                </a>

                {/* Usually replies status */}
                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-[#6B5744] pt-1 relative z-10">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                  <span>Usually replies within 2 hours</span>
                </div>
              </div>
            </aside>

            {/* Right Main Grid */}
            <main className="flex-1 w-full space-y-6">
              {/* Top Grid Info Bar (No white background box) */}
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200/80 px-1 py-1">
                <p className="text-xs sm:text-sm text-neutral-600 font-medium">
                  Showing{" "}
                  <span className="font-bold text-neutral-900">
                    {filteredBooks.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}–
                    {Math.min(currentPage * itemsPerPage, filteredBooks.length)}
                  </span>{" "}
                  of <span className="font-bold text-neutral-900">{filteredBooks.length}</span> results
                </p>

                {/* 4 Columns vs 5 Columns Grid Toggle Icon Buttons */}
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm p-1 rounded-xl border border-neutral-200/90 shadow-sm">
                  {/* 4 Columns Icon */}
                  <button
                    type="button"
                    onClick={() => setGridCols(4)}
                    title="4 Columns Grid"
                    aria-label="4 Columns Grid"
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

                  {/* 5 Columns Icon */}
                  <button
                    type="button"
                    onClick={() => setGridCols(5)}
                    title="5 Columns Grid"
                    aria-label="5 Columns Grid"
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
              {currentBooks.length === 0 ? (
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-neutral-200 p-12 text-center space-y-4">
                  <p className="text-base text-neutral-600">No books found matching your filter or search criteria.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All Books");
                      setSearchQuery("");
                      setSortBy("popularity");
                    }}
                    className="bg-[#9C7A4F] text-white px-5 py-2.5 rounded-xl text-xs font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : gridCols === 5 ? (
                /* VIP HORIZONTAL CARD VIEW (No Text Cutoff, Compact Neat Card Height/Width) */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
                  {currentBooks.map((book) => {
                    const isWishlisted = !!wishlist[book.id];

                    return (
                      <div
                        key={book.id}
                        className="group bg-white/95 backdrop-blur-sm rounded-2xl border border-neutral-200/90 shadow-[0_6px_20px_rgba(0,0,0,0.05),0_2px_8px_rgba(156,122,79,0.04)] hover:shadow-[0_12px_30px_rgba(156,122,79,0.15)] hover:-translate-y-1 hover:border-[#9C7A4F]/40 transition-all duration-300 p-3.5 sm:p-4 flex items-stretch gap-3.5 sm:gap-4 overflow-hidden min-h-[160px] sm:min-h-[175px]"
                      >
                        {/* Left: 3D Book Cover Artwork */}
                        <div
                          onClick={() => setSelectedBookModal(book)}
                          className="relative w-28 xs:w-32 sm:w-36 aspect-[3/4] shrink-0 bg-transparent p-0.5 flex items-center justify-center cursor-pointer rounded-xl overflow-hidden shadow-sm"
                        >
                          <BookCoverArtwork book={book} />
                        </div>

                        {/* Right: Book Details & Actions */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-0.5 space-y-2">
                          {/* Title, Author & Wishlist (Full Title Visible, No Ellipses Cutoff) */}
                          <div className="space-y-0.5">
                            <div className="flex items-start justify-between gap-1.5">
                              <h3
                                title={book.title}
                                onClick={() => setSelectedBookModal(book)}
                                className="font-serif font-bold text-sm sm:text-base text-neutral-900 leading-snug group-hover:text-[#9C7A4F] transition-colors cursor-pointer"
                              >
                                {book.title}
                              </h3>

                              {/* Wishlist Heart Icon */}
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

                          {/* Price & In Stock (Clean Side-by-Side Alignment) */}
                          <div className="flex items-center justify-between gap-2 py-0.5">
                            <div className="font-serif font-bold text-base sm:text-lg text-[#9C7A4F]">
                              Rs. {book.price.toLocaleString()}
                            </div>
                            <div className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span>In Stock</span>
                            </div>
                          </div>

                          {/* WhatsApp Order Button Anchored at Bottom */}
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
                /* VERTICAL GRID VIEW (4 Columns) */
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {currentBooks.map((book) => {
                    const isWishlisted = !!wishlist[book.id];

                    return (
                      <div
                        key={book.id}
                        className="group bg-white/95 backdrop-blur-sm rounded-2xl border border-neutral-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.06),0_2px_8px_rgba(156,122,79,0.06)] hover:shadow-[0_20px_45px_-10px_rgba(156,122,79,0.22),0_8px_20px_-4px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 hover:border-[#9C7A4F]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden p-3 sm:p-4"
                      >
                        {/* Top Book Cover Wrapper — Full Bleed Image Area, No White Side Space, No Hover Image Cut */}
                        <div
                          onClick={() => setSelectedBookModal(book)}
                          className="relative w-full aspect-[3/4] rounded-xl overflow-hidden cursor-pointer bg-neutral-100 shadow-sm"
                        >
                          <BookCoverArtwork book={book} />

                          {/* Wishlist Heart Icon */}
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

                        {/* Book Details */}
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

                            {/* WhatsApp Order Button */}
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

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="pt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-9 h-9 rounded-xl border border-neutral-200 bg-white/90 flex items-center justify-center text-neutral-700 disabled:opacity-40 hover:bg-neutral-100 transition-colors shadow-sm"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handlePageChange(p)}
                      className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all ${
                        currentPage === p
                          ? "bg-[#9C7A4F] text-white shadow-sm font-bold"
                          : "border border-neutral-200 bg-white/90 text-neutral-700 hover:bg-neutral-100"
                      }`}
                    >
                      {p}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-9 h-9 rounded-xl border border-neutral-200 bg-white/90 flex items-center justify-center text-neutral-700 disabled:opacity-40 hover:bg-neutral-100 transition-colors shadow-sm"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </main>
          </div>
        </section>

        {/* 4. Bottom Why Choose Section */}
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
