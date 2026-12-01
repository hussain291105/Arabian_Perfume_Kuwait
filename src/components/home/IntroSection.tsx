
import { ArrowRight } from "lucide-react";

export default function IntroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f5f1e8] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
      <div className="mx-auto max-w-[1600px]">
        {/* Section label */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#b8945c]" />

          <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#b8945c] sm:text-[10px]">
            Our philosophy
          </p>

          <span className="h-px w-8 bg-[#b8945c]" />
        </div>

        {/* Main statement */}
        <div className="mx-auto mt-10 max-w-[1000px] text-center">
          <h2 className="font-serif text-[clamp(32px,5vw,68px)] font-normal leading-[1.15] tracking-[-0.035em] text-[#211c16]">
            More than a fragrance.
            <br />
            <span className="italic text-[#b8945c]">
              An expression of who you are.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-[650px] text-[12px] leading-7 text-[#777066] sm:text-sm sm:leading-8">
            Inspired by centuries of Arabian fragrance traditions, we bring
            together precious ingredients, timeless craftsmanship and modern
            elegance to create scents that tell your story without saying a word.
          </p>
        </div>

        {/* Brand values */}
        <div className="mt-20 grid grid-cols-1 border-t border-[#211c16]/10 sm:grid-cols-3">
          {/* Value 1 */}
          <div className="flex flex-col items-center border-b border-[#211c16]/10 px-6 py-10 text-center sm:border-b-0 sm:border-r sm:py-12">
            <span className="font-serif text-3xl italic text-[#b8945c]">
              I
            </span>

            <h3 className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#211c16]">
              Timeless Heritage
            </h3>

            <p className="mt-3 max-w-[260px] text-[11px] leading-6 text-[#777066]">
              Rooted in the rich traditions of Arabian perfumery.
            </p>
          </div>

          {/* Value 2 */}
          <div className="flex flex-col items-center border-b border-[#211c16]/10 px-6 py-10 text-center sm:border-b-0 sm:border-r sm:py-12">
            <span className="font-serif text-3xl italic text-[#b8945c]">
              II
            </span>

            <h3 className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#211c16]">
              Exceptional Ingredients
            </h3>

            <p className="mt-3 max-w-[260px] text-[11px] leading-6 text-[#777066]">
              Carefully selected notes with depth, character and distinction.
            </p>
          </div>

          {/* Value 3 */}
          <div className="flex flex-col items-center px-6 py-10 text-center sm:py-12">
            <span className="font-serif text-3xl italic text-[#b8945c]">
              III
            </span>

            <h3 className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#211c16]">
              Personal Expression
            </h3>

            <p className="mt-3 max-w-[260px] text-[11px] leading-6 text-[#777066]">
              Fragrances that become an unforgettable part of your identity.
            </p>
          </div>
        </div>

        {/* Explore link */}
        <div className="mt-12 flex justify-center">
          <a
            href="#collections"
            className="group inline-flex items-center gap-3 border-b border-[#b8945c]/50 pb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#211c16] transition-colors hover:text-[#b8945c]"
          >
            Explore our world

            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
