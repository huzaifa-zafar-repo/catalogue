"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Sparkles, Phone, MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Best Sellers", href: "/bestsellers" },
];

const BOTTOM_NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Catalogue", href: "/catalogue", icon: BookOpen },
  { label: "Best Sellers", href: "/bestsellers", icon: Sparkles },
  { label: "Contact", href: "/contact", icon: MessageCircle },
];

export default function Header() {
  const pathname = usePathname();
  const activeHref = pathname || "/";

  return (
    <>
      {/* Top Header */}
      <header className="relative w-full bg-white border-b border-neutral-100 lg:border-b-0">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:h-20 lg:px-10">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center" aria-label="Xintral Books Home">
            <Image
              src="/assets/logo.png"
              alt="Xintral Books"
              width={160}
              height={64}
              priority
              className="h-[46px] w-auto sm:h-[52px] lg:h-[58px] max-h-[82%] object-contain"
            />
          </Link>

          {/* Desktop Navigation (Home, Catalogue, Best Sellers) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex lg:items-center lg:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = link.href === activeHref;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative pb-2 text-[15px] font-medium tracking-wide transition-colors hover:text-neutral-600 ${
                    isActive ? "text-neutral-900 font-semibold" : "text-neutral-800"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-[#9C7A4F]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4 sm:gap-5 lg:gap-6">
            <a
              href="tel:+923120031236"
              aria-label="Call Us"
              className="inline-flex items-center justify-center text-neutral-900 transition-colors hover:text-[#9C7A4F]"
            >
              <Phone size={20} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </header>

      {/* App-style Mobile & Tablet Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-neutral-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] lg:hidden"
      >
        <div className="mx-auto flex h-16 max-w-md items-center justify-around px-2">
          {BOTTOM_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isContact = item.label === "Contact";
            const isActive = !isContact && item.href === activeHref;

            if (isContact) {
              return (
                <a
                  key={item.label}
                  href="https://wa.me/923120031236?text=Hi%20Xintral%20Books,%20I%20want%20to%20get%20in%20touch."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex flex-col items-center justify-center py-1 px-3 transition-colors text-neutral-500 hover:text-[#9C7A4F]"
                >
                  <div className="relative">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="mt-1 text-[11px] tracking-tight font-medium">
                    {item.label}
                  </span>
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative flex flex-col items-center justify-center py-1 px-3 transition-colors ${
                  isActive ? "text-[#9C7A4F]" : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <div className="relative">
                  <Icon size={20} strokeWidth={isActive ? 2.2 : 1.75} />
                </div>
                <span className={`mt-1 text-[11px] tracking-tight ${isActive ? "font-semibold text-[#9C7A4F]" : "font-medium"}`}>
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 h-[2.5px] w-6 rounded-full bg-[#9C7A4F]" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}