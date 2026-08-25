import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Best Sellers", href: "/bestsellers" },
];

const CUSTOMER_LINKS = [
  { label: "Contact Us", href: "/xintral" },
  { label: "My Account", href: "/xintral" },
  { label: "Wishlist", href: "/xintral" },
  { label: "Shopping Cart", href: "/xintral" },
  { label: "Shipping & Returns", href: "/xintral" },
];

const linkClasses =
  "text-sm text-neutral-400 transition-colors duration-200 hover:text-[#C9A876]";

export default function Footer() {
  return (
    <footer className="w-full bg-black">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="flex flex-col items-start">
            <Link href="/" aria-label="Xintral Books Home" className="inline-flex">
              <Image
                src="/assets/logo.png"
                alt="Xintral Books"
                width={160}
                height={64}
                className="h-12 w-auto sm:h-14 lg:h-[58px] brightness-0 invert object-contain"
              />
            </Link>
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-neutral-400">
              Discover stories, ideas, and books worth bringing home.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {QUICK_LINKS.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Customer */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Customer
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {CUSTOMER_LINKS.map((link, idx) => (
                <li key={idx}>
                  <a
                    href="https://wa.me/923120031236?text=Hi%20Xintral%20Books,%20I%20want%20to%20get%20in%20touch."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClasses}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href="mailto:xintrallaba@gmail.com"
                  className={`flex items-center gap-2.5 ${linkClasses}`}
                >
                  <Mail size={16} strokeWidth={1.75} className="shrink-0 text-[#C9A876]" />
                  xintrallaba@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923120031236"
                  className={`flex items-center gap-2.5 ${linkClasses}`}
                >
                  <Phone size={16} strokeWidth={1.75} className="shrink-0 text-[#C9A876]" />
                  +92 312 0031236
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-neutral-400">
                <MapPin size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[#C9A876]" />
                <span>221B Baker Street, London</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-white/10 pt-5 sm:mt-12">
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-xs text-neutral-500">
              © 2026 Xintral Books. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/xintral"
                className="text-xs text-neutral-500 transition-colors duration-200 hover:text-[#C9A876]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/xintral"
                className="text-xs text-neutral-500 transition-colors duration-200 hover:text-[#C9A876]"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}