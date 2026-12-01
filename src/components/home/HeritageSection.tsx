
import { ArrowRight } from "lucide-react";

export default function HeritageSection() {
  return (
    <section
      id="heritage"
      className="overflow-hidden bg-[#f5f1e8] px-6 py-20 sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1515630776645-4e6c9b7e6b7c?auto=format&fit=crop&w=1400&q=90"
              alt="Luxury Arabian fragrance craftsmanship"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#171511]/35 via-transparent to-transparent" />
          </div>

          {/* Image label */}
          <div className="absolute -bottom-5 -right-3 bg-[#211c16] px-5 py-4 sm:-right-5 sm:px-7 sm:py-5">
            <p className="font-serif text-2xl italic text-[#d0b17c] sm:text-3xl">
              The art of scent
            </p>

            <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-[#f5f1e8]/60 sm:text-[9px]">
              Tradition meets timeless elegance
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="lg:pl-4">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#b8945c]" />

            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#b8945c] sm:text-[10px]">
              Our heritage
            </p>
          </div>

          {/* Heading */}
          <h2 className="mt-7 font-serif text-[clamp(38px,5vw,68px)] font-normal leading-[1.08] tracking-[-0.035em] text-[#211c16]">
            Rooted in tradition.
            <br />
            <span className="italic text-[#b8945c]">
              Created for today.
            </span>
          </h2>

          {/* Description */}
          <div className="mt-7 max-w-[550px] space-y-5 text-xs leading-7 text-[#777066] sm:text-sm sm:leading-8">
            <p>
              Inspired by the rich heritage of Arabian perfumery,
              we believe fragrance is more than something you wear.
              It is an expression of identity, a memory carried
              through time, and a feeling that stays long after
              the moment has passed.
            </p>

            <p>
              From the depth of oud to the warmth of amber and
              the softness of musk, every fragrance is thoughtfully
              composed to create an experience that feels personal,
              distinctive and unforgettable.
            </p>
          </div>

          {/* Divider */}
          <div className="my-8 h-px max-w-[500px] bg-[#211c16]/10" />

          {/* Heritage points */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <p className="font-serif text-2xl text-[#b8945c]">01</p>

              <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#211c16]">
                Timeless tradition
              </p>
            </div>

            <div>
              <p className="font-serif text-2xl text-[#b8945c]">02</p>

              <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#211c16]">
                Artful composition
              </p>
            </div>

            <div>
              <p className="font-serif text-2xl text-[#b8945c]">03</p>

              <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#211c16]">
                Lasting impressions
              </p>
            </div>
          </div>

          {/* CTA */}
          <a
            href="#collections"
            className="group mt-9 inline-flex items-center gap-4 border-b border-[#b8945c] pb-3 text-[9px] font-medium uppercase tracking-[0.2em] text-[#211c16] transition-colors hover:text-[#b8945c]"
          >
            Discover our world

            <ArrowRight
              size={15}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
