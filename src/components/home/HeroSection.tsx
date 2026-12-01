
import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate min-h-[650px] w-full overflow-hidden bg-[#17130f] text-[#f5f1e8] md:min-h-[760px]"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[1500ms] hover:scale-[1.02]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=2400&q=95')",
        }}
      />

      {/* Image overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#100d09]/95 via-[#100d09]/70 to-[#100d09]/15" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#100d09]/55 via-transparent to-[#100d09]/10" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[650px] max-w-[1600px] flex-col justify-between px-6 pb-8 pt-24 sm:px-10 md:min-h-[760px] md:px-16 md:pb-12 md:pt-32">
        <div className="max-w-[750px]">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#c6a36a]" />

            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#d0b17c] sm:text-[10px]">
              The art of Arabian perfumery
            </p>
          </div>

          {/* Headline */}
          <h1 className="mt-8 font-serif text-[clamp(52px,8vw,112px)] font-normal leading-[0.94] tracking-[-0.045em]">
            A scent that
            <br />
            <span className="italic text-[#d0b17c]">becomes</span>
            <br />
            your signature.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[480px] font-serif text-[13px] leading-7 text-[#f5f1e8]/75 sm:text-sm sm:leading-8">
            Discover the timeless richness of Arabian fragrance.
            Crafted with captivating notes of oud, amber, musk
            and rare ingredients to leave an unforgettable impression.
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#bestsellers"
              className="group inline-flex min-h-[48px] items-center justify-center gap-4 border border-[#d0b17c] bg-[#d0b17c] px-6 text-[9px] font-medium uppercase tracking-[0.16em] text-[#17130f] transition-all duration-300 hover:bg-[#e0c697]/80 sm:px-8"
            >
              Discover fragrances

              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#collections"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#f5f1e8]/40 px-6 text-[9px] font-medium uppercase tracking-[0.16em] text-[#f5f1e8] transition-all duration-300 hover:border-[#f5f1e8]/60 hover:bg-[#f5f1e8]/10 hover:text-[#f5f1e8] sm:px-8"
            >
              Explore collections
            </a>
          </div>
        </div>

        {/* Bottom details */}
        <div className="mt-20 flex items-end justify-between gap-4">
          {/* Slider indicator */}
          <div className="flex items-center gap-4">
            <span className="text-[9px] tracking-[0.2em] text-[#f5f1e8]/70">
              01
            </span>

            <span className="h-px w-12 bg-[#d0b17c]" />

            <span className="text-[9px] tracking-[0.2em] text-[#f5f1e8]/40">
              03
            </span>
          </div>

          {/* Scroll indicator */}
          <a
            href="#collections"
            className="group flex items-center gap-3 text-[8px] uppercase tracking-[0.2em] text-[#f5f1e8]/65 transition-colors hover:text-[#d0b17c] sm:text-[9px]"
          >
            Discover more

            <ChevronDown
              size={15}
              strokeWidth={1.5}
              className="animate-bounce"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
