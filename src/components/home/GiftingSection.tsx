
import { ArrowRight, Gift } from "lucide-react";

export default function GiftingSection() {
  return (
    <section
      id="gifting"
      className="relative overflow-hidden bg-[#e9e1d3]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image */}
        <div className="relative min-h-[380px] overflow-hidden sm:min-h-[500px] lg:min-h-[620px]">
          <img
            src="https://images.unsplash.com/photo-1513201099705-a9a5c2c4f8e7?auto=format&fit=crop&w=1600&q=90"
            alt="Elegant luxury gift presentation"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#171511]/30 via-transparent to-transparent" />

          {/* Image label */}
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10">
            <p className="text-[9px] uppercase tracking-[0.25em] text-white/80">
              Thoughtfully chosen
            </p>

            <p className="mt-2 font-serif text-3xl italic text-white sm:text-4xl">
              Beautifully remembered.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex items-center px-6 py-20 sm:px-12 sm:py-24 lg:px-16 xl:px-24">
          <div className="max-w-[540px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <Gift size={15} className="text-[#b8945c]" />

              <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#b8945c] sm:text-[10px]">
                The art of gifting
              </p>
            </div>

            {/* Heading */}
            <h2 className="mt-7 font-serif text-[clamp(38px,5vw,64px)] font-normal leading-[1.08] tracking-[-0.035em] text-[#211c16]">
              A gift that
              <br />
              <span className="italic text-[#b8945c]">
                lingers in memory.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-[460px] text-xs leading-7 text-[#777066] sm:text-sm sm:leading-8">
              Celebrate life's meaningful moments with the timeless
              gift of fragrance. Thoughtfully selected scents,
              beautifully presented, and made to leave a lasting
              impression.
            </p>

            {/* Features */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <span className="h-px w-8 bg-[#b8945c]" />

                <p className="text-[9px] uppercase tracking-[0.15em] text-[#211c16]">
                  Elegant gift presentation
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-px w-8 bg-[#b8945c]" />

                <p className="text-[9px] uppercase tracking-[0.15em] text-[#211c16]">
                  Fragrances for every occasion
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-px w-8 bg-[#b8945c]" />

                <p className="text-[9px] uppercase tracking-[0.15em] text-[#211c16]">
                  A memorable gesture
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="#collections"
              className="group mt-9 rounded-full inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#211c16] px-8 font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-[#b8945c]"
              style={{ color: "#FFFFFF" }}
            >
              <span className="text-[10px] leading-none" style={{ color: "#FFFFFF" }}>
                Explore gifts
              </span>

              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: "#FFFFFF" }}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
