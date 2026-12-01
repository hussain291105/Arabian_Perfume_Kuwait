
"use client";

import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

const fragranceStyles = [
  {
    id: "oud",
    name: "Rich & Woody",
    description: "Oud, woods and deep smoky notes",
    recommendation: "Explore our Oud Collection",
  },
  {
    id: "fresh",
    name: "Fresh & Citrus",
    description: "Bright, refreshing and energising",
    recommendation: "Explore fresh fragrances",
  },
  {
    id: "floral",
    name: "Floral & Elegant",
    description: "Rose, jasmine and delicate florals",
    recommendation: "Explore floral fragrances",
  },
  {
    id: "warm",
    name: "Warm & Sensual",
    description: "Amber, vanilla and rich musk",
    recommendation: "Explore warm fragrances",
  },
];

export default function FragranceFinderSection() {
  const [selectedStyle, setSelectedStyle] = useState("oud");

  const selected = fragranceStyles.find(
    (style) => style.id === selectedStyle,
  );

  return (
    <section
      id="fragrance-finder"
      className="relative overflow-hidden bg-[#211c16] px-6 py-24 text-[#f5f1e8] sm:px-10 md:py-32 lg:px-16"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#b8945c]/10" />

      <div className="pointer-events-none absolute -right-24 -top-24 h-[350px] w-[350px] rounded-full border border-[#b8945c]/10" />

      <div className="relative mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          {/* Left content */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <Sparkles size={14} className="text-[#d0b17c]" />

              <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#d0b17c] sm:text-[10px]">
                Your fragrance journey
              </p>
            </div>

            {/* Heading */}
            <h2 className="mt-7 font-serif text-[clamp(38px,5vw,68px)] font-normal leading-[1.05] tracking-[-0.035em]">
              Find the scent
              <br />
              <span className="italic text-[#d0b17c]">
                that feels like you.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-[480px] text-xs leading-7 text-[#f5f1e8]/65 sm:text-sm sm:leading-8">
              Every fragrance tells a different story. Discover
              the scent that reflects your personality, your
              mood and the moments you want to remember.
            </p>

            {/* Decorative details */}
            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#b8945c]" />

              <p className="text-[9px] uppercase tracking-[0.2em] text-[#f5f1e8]/45">
                Your signature starts here
              </p>
            </div>
          </div>

          {/* Right finder panel */}
          <div className="border border-[#f5f1e8]/10 bg-[#f5f1e8]/[0.03] p-5 sm:p-8">
            {/* Panel heading */}
            <div className="border-b border-[#f5f1e8]/10 pb-5">
              <p className="text-[9px] uppercase tracking-[0.22em] text-[#d0b17c]">
                Step 01
              </p>

              <h3 className="mt-3 font-serif text-2xl font-normal text-[#f5f1e8] sm:text-3xl">
                What do you love?
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#f5f1e8]/50">
                Choose the fragrance family that speaks to you.
              </p>
            </div>

            {/* Choices */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {fragranceStyles.map((style) => {
                const isSelected = selectedStyle === style.id;

                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setSelectedStyle(style.id)}
                    className={`group flex min-h-[105px] flex-col items-start justify-center border p-4 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-[#d0b17c] bg-[#d0b17c]/10"
                        : "border-[#f5f1e8]/10 hover:border-[#d0b17c]/50"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <h4
                        className={`font-serif text-lg transition-colors ${
                          isSelected
                            ? "text-[#d0b17c]"
                            : "text-[#f5f1e8]"
                        }`}
                      >
                        {style.name}
                      </h4>

                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? "border-[#d0b17c] bg-[#d0b17c]"
                            : "border-[#f5f1e8]/30"
                        }`}
                      >
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#211c16]" />
                        )}
                      </span>
                    </div>

                    <p className="mt-2 text-[10px] leading-5 text-[#f5f1e8]/50">
                      {style.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected result */}
            <div className="mt-6 border-t border-[#f5f1e8]/10 pt-5">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#d0b17c]">
                Your fragrance direction
              </p>

              <p className="mt-2 font-serif text-lg text-[#f5f1e8]">
                {selected?.recommendation}
              </p>

              {/* CTA */}
              <a
                href="#bestsellers"
                className="group mt-5 rounded-full flex min-h-[50px] w-full items-center justify-center gap-3 bg-[#d0b17c] px-5 text-[9px] font-medium uppercase tracking-[0.2em] text-[#211c16] transition-colors duration-300 hover:bg-[#e0c697]"
              >
                Discover your fragrance

                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
