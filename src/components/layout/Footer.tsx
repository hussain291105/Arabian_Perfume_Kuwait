
import { ArrowUp, Mail } from "lucide-react";

const shopLinks = [
  { label: "All Fragrances", href: "#bestsellers" },
  { label: "Oud Collection", href: "#collections" },
  { label: "Eau de Parfum", href: "#collections" },
  { label: "Musk Collection", href: "#collections" },
  { label: "Gift Sets", href: "#gifting" },
];

const companyLinks = [
  { label: "Our Story", href: "#heritage" },
  { label: "Our Philosophy", href: "#intro" },
  { label: "Fragrance Finder", href: "#fragrance-finder" },
  { label: "Contact Us", href: "mailto:hello@arabianperfumes.com" },
];

const supportLinks = [
  { label: "Shipping & Delivery", href: "#" },
  { label: "Returns & Exchanges", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M13.4 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.1V13h2.8v8h3.5Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#171511] text-[#f5f1e8]">
      {/* Main footer */}
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1600px]">
          {/* Top section */}
          <div className="grid grid-cols-1 gap-12 border-b border-[#f5f1e8]/10 pb-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
            {/* Brand */}
            <div className="max-w-[350px]">
              <a href="#" className="inline-block">
                <div className="font-serif text-3xl font-normal tracking-[0.12em]">
                  ARABIAN
                </div>

                <div className="mt-1 text-[8px] font-medium uppercase tracking-[0.42em] text-[#d0b17c]">
                  Perfumes
                </div>
              </a>

              <p className="mt-6 text-xs leading-7 text-[#f5f1e8]/50">
                Discover the art of Arabian perfumery.
                Timeless fragrances crafted to express
                individuality, elegance and lasting memories.
              </p>

              {/* Social links */}
              <div className="mt-7 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/arabianperfumeskwt"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center border border-[#f5f1e8]/15 transition-colors hover:border-[#d0b17c] hover:text-[#d0b17c]"
                >
                  <InstagramIcon />
                </a>

                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center border border-[#f5f1e8]/15 transition-colors hover:border-[#d0b17c] hover:text-[#d0b17c]"
                >
                  <FacebookIcon />
                </a>

                <a
                  href="mailto:hello@arabianperfumes.com"
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center border border-[#f5f1e8]/15 transition-colors hover:border-[#d0b17c] hover:text-[#d0b17c]"
                >
                  <Mail size={16} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Shop */}
            <div>
              <h3 className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#d0b17c]">
                Shop
              </h3>

              <ul className="mt-6 space-y-4">
                {shopLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-[#f5f1e8]/55 transition-colors hover:text-[#d0b17c]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#d0b17c]">
                Company
              </h3>

              <ul className="mt-6 space-y-4">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-[#f5f1e8]/55 transition-colors hover:text-[#d0b17c]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer care */}
            <div>
              <h3 className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#d0b17c]">
                Customer Care
              </h3>

              <ul className="mt-6 space-y-4">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-[#f5f1e8]/55 transition-colors hover:text-[#d0b17c]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom footer */}
          <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[9px] tracking-[0.1em] text-[#f5f1e8]/35">
              {"\u00a9"} {new Date().getFullYear()} Arabian Perfumes.
              All rights reserved.
            </p>

            <a
              href="#"
              className="group flex items-center gap-2 text-[9px] uppercase tracking-[0.15em] text-[#f5f1e8]/45 transition-colors hover:text-[#d0b17c]"
            >
              Back to top

              <ArrowUp
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
