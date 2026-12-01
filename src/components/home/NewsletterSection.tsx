
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Newsletter backend integration will be added later.
    alert("Thank you for joining our fragrance community!");

    setEmail("");
  };

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden bg-[#211c16] px-6 py-20 sm:px-10 md:py-28 lg:px-16"
    >
      {/* Decorative rings */}
      <div className="pointer-events-none absolute -left-48 -top-48 h-[500px] w-[500px] rounded-full border border-[#b8945c]/10" />

      <div className="pointer-events-none absolute -left-28 -top-28 h-[350px] w-[350px] rounded-full border border-[#b8945c]/10" />

      <div className="relative mx-auto max-w-[1600px]">
        <div className="mx-auto max-w-[720px] text-center">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#b8945c]" />

            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#d0b17c] sm:text-[10px]">
              Stay connected
            </p>

            <span className="h-px w-8 bg-[#b8945c]" />
          </div>

          {/* Heading */}
          <h2 className="mt-7 font-serif text-[clamp(38px,5vw,64px)] font-normal leading-[1.08] tracking-[-0.035em] text-[#f5f1e8]">
            Discover the world
            <br />
            <span className="italic text-[#d0b17c]">
              of fragrance.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-[500px] text-xs leading-7 text-[#f5f1e8]/60 sm:text-sm sm:leading-8">
            Be the first to discover new fragrances, exclusive
            collections and stories from the world of Arabian
            perfumery.
          </p>

          {/* Signup form */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-9 flex max-w-[550px] flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Mail
                size={16}
                strokeWidth={1.5}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d0b17c]/60"
              />

              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                className="h-[52px] w-full rounded-full border border-[#f5f1e8]/15 bg-[#f5f1e8]/5 pl-11 pr-4 text-xs text-[#f5f1e8] outline-none transition-colors placeholder:text-[#f5f1e8]/35 focus:border-[#d0b17c]"
              />
            </div>

            <button
              type="submit"
              className="group flex h-[52px] rounded-full items-center justify-center gap-3 bg-[#d0b17c] px-7 text-[9px] font-medium uppercase tracking-[0.2em] text-[#211c16] transition-colors duration-300 hover:bg-[#e0c697] sm:min-w-[175px]"
            >
              Subscribe

              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </form>

          {/* Privacy */}
          <p className="mt-5 text-[9px] leading-5 tracking-[0.08em] text-[#f5f1e8]/35">
            By subscribing, you agree to receive updates from
            Arabian Perfumes. You may unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
