
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    title: "Oud Collection",
    subtitle: "The depth of tradition",
    description: "Rich, powerful and unmistakably Arabian.",
    href: "#oud",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cd5d4c5b0e?auto=format&fit=crop&w=1200&q=90",
    position: "center",
  },
  {
    title: "Eau de Parfum",
    subtitle: "Everyday sophistication",
    description: "Distinctive fragrances for every moment.",
    href: "#eau-de-parfum",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=90",
    position: "center",
  },
  {
    title: "Musk Collection",
    subtitle: "Soft. Sensual. Timeless.",
    description: "A captivating fragrance that stays with you.",
    href: "#musk",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=90",
    position: "center",
  },
  {
    title: "Gift Sets",
    subtitle: "The art of giving",
    description: "Beautifully curated moments of luxury.",
    href: "#gift-sets",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=90",
    position: "center",
  },
];

export default function CategorySection() {
  return (
    <section
      id="collections"
      className="bg-[#f5f1e8] px-6 pb-24 sm:px-10 md:pb-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Section heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#b8945c]" />

            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#b8945c] sm:text-[10px]">
              Find your fragrance
            </p>

            <span className="h-px w-8 bg-[#b8945c]" />
          </div>

          <h2 className="mt-6 font-serif text-[clamp(32px,4.5vw,58px)] font-normal tracking-[-0.035em] text-[#211c16]">
            Explore our collections
          </h2>

          <p className="mt-4 max-w-[500px] text-xs leading-7 text-[#777066] sm:text-sm">
            Discover a world of captivating scents, each crafted
            to reflect a different expression of luxury.
          </p>
        </div>

        {/* Category grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:gap-5">
          {categories.map((category, index) => (
            <a
              key={category.title}
              href={category.href}
              className="group relative isolate min-h-[420px] overflow-hidden bg-[#211c16] sm:min-h-[480px] lg:min-h-[560px]"
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{
                  backgroundImage: `url('${category.image}')`,
                  backgroundPosition: category.position,
                }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#100d09]/90 via-[#100d09]/25 to-[#100d09]/5 transition-opacity duration-500 group-hover:from-[#100d09]/80" />

              {/* Card content */}
              <div className="relative flex min-h-[420px] flex-col justify-between p-6 sm:min-h-[480px] sm:p-8 lg:min-h-[560px] lg:p-10">
                {/* Number */}
                <div className="flex items-center justify-between">
                  <span className="text-[9px] tracking-[0.2em] text-[#f5f1e8]/60">
                    COLLECTION 0{index + 1}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f5f1e8]/30 text-[#f5f1e8] transition-all duration-300 group-hover:border-[#d0b17c] group-hover:bg-[#d0b17c] group-hover:text-[#17130f]">
                    <ArrowUpRight size={17} strokeWidth={1.5} />
                  </span>
                </div>

                {/* Bottom content */}
                <div className="max-w-[420px]">
                  <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#d0b17c] sm:text-[10px]">
                    {category.subtitle}
                  </p>

                  <h3 className="mt-3 font-serif text-[clamp(32px,4vw,50px)] font-normal leading-tight text-[#f5f1e8]">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#f5f1e8]/70">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#f5f1e8]">
                      Explore collection
                    </span>

                    <span className="h-px w-8 bg-[#d0b17c] transition-all duration-300 group-hover:w-14" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
