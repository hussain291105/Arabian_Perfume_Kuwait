
"use client";

import { useState } from "react";
import {
  Menu,
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  X,
  ChevronRight,
} from "lucide-react";
import { useCartWishlist } from "@/context/CartWishlistContext";

const navigation = [
  { label: "SHOP", href: "#bestsellers" },
  { label: "COLLECTIONS", href: "#collections" },
  { label: "OUR STORY", href: "#heritage" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, wishlist } = useCartWishlist();

  return (
    <header className="relative z-50 w-full border-b border-[#211c16]/10 bg-[#f5f1e8]">
      {/* Main navigation */}
      <div className="relative grid h-[82px] grid-cols-3 items-center px-5 md:h-[100px] md:px-10 lg:px-16">
        {/* Left navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative whitespace-nowrap text-[10px] font-medium tracking-[0.15em] text-[#514a40] transition-colors duration-300 hover:text-[#b8945c]"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#b8945c] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-start text-[#211c16] transition-colors hover:text-[#b8945c] lg:hidden"
        >
          {mobileMenuOpen ? (
            <X size={21} strokeWidth={1.5} />
          ) : (
            <Menu size={21} strokeWidth={1.5} />
          )}
        </button>

        {/* Center logo */}
        <a
          href="/"
          aria-label="Arabian Perfumes home"
          className="col-start-2 flex flex-col items-center justify-center justify-self-center text-[#211c16]"
        >
          <span className="border-b-[1.5px] border-current pb-[5px] font-serif text-[22px] font-normal tracking-[0.17em] sm:text-[27px] md:text-[32px]">
            ARABIAN
          </span>

          <span className="mt-[5px] pl-[0.5em] text-[7px] tracking-[0.48em] sm:text-[8px] md:text-[9px]">
            PERFUMES
          </span>
        </a>

        {/* Right actions */}
        <div className="col-start-3 flex items-center justify-self-end gap-2 sm:gap-4 md:gap-5">
          {/* Desktop right navigation */}
          <div className="hidden items-center gap-6 xl:flex">
            <a
              href="#gifting"
              className="text-[10px] tracking-[0.15em] text-[#514a40] transition-colors hover:text-[#b8945c]"
            >
              GIFTING
            </a>
          </div>

          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex h-9 w-9 items-center justify-center text-[#211c16] transition-colors hover:text-[#b8945c]"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>

          {/* Account */}
          <a
            href="/account"
            aria-label="Account"
            className="hidden h-9 w-9 items-center justify-center text-[#211c16] transition-colors hover:text-[#b8945c] sm:flex"
          >
            <UserRound size={18} strokeWidth={1.5} />
          </a>

          {/* Wishlist */}
          <a
            href="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative flex h-9 w-9 items-center justify-center text-[#211c16] transition-colors hover:text-[#b8945c]"
          >
            <Heart size={18} strokeWidth={1.5} />

            {wishlist.length > 0 && (
              <span className="absolute right-0 top-0 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#b8945c] px-1 text-[8px] text-white">
                {wishlist.length}
              </span>
            )}
          </a>

          {/* Shopping bag */}
          <a
            href="/cart"
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative flex h-9 w-9 items-center justify-center text-[#211c16] transition-colors hover:text-[#b8945c]"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />

            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#b8945c] px-1 text-[8px] text-white">
                {cartCount}
              </span>
            )}
          </a>
        </div>
      </div>

      {/* Search panel */}
      {searchOpen && (
        <div className="border-t border-[#211c16]/10 bg-[#f5f1e8] px-5 py-5 md:px-10">
          <div className="mx-auto flex max-w-3xl items-center gap-4">
            <Search
              size={18}
              strokeWidth={1.5}
              className="shrink-0 text-[#777066]"
            />

            <input
              type="text"
              autoFocus
              placeholder="Search fragrances, oud, collections..."
              className="min-w-0 flex-1 border-0 border-b border-[#211c16]/20 bg-transparent py-3 text-sm text-[#211c16] outline-none placeholder:text-[#777066] focus:border-[#b8945c]"
            />

            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="text-[#777066] transition-colors hover:text-[#b8945c]"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#211c16]/10 bg-[#f5f1e8] lg:hidden">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-[#211c16]/10 px-5 py-5 text-[11px] tracking-[0.17em] text-[#211c16] transition-colors hover:text-[#b8945c]"
            >
              {item.label}
              <ChevronRight size={15} strokeWidth={1.5} />
            </a>
          ))}

          <a
            href="#gifting"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between border-b border-[#211c16]/10 px-5 py-5 text-[11px] tracking-[0.17em] text-[#211c16] transition-colors hover:text-[#b8945c]"
          >
            GIFTING
            <ChevronRight size={15} strokeWidth={1.5} />
          </a>

          <a
            href="/account"
            className="flex items-center gap-3 px-5 py-5 text-[11px] tracking-[0.17em] text-[#514a40]"
          >
            <UserRound size={17} strokeWidth={1.5} />
            MY ACCOUNT
          </a>
        </div>
      )}
    </header>
  );
}
