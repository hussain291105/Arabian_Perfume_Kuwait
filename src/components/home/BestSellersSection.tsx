"use client";

import { ArrowRight, Star, Heart } from "lucide-react";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { products as allProducts, formatPrice } from "@/data/products";

const bestSellers = allProducts.slice(0, 4);

const products = [
  {
    name: "Oud Royale",
    category: "Eau de Parfum",
    description: "Oud \u00b7 Amber \u00b7 Saffron",
    price: "\u20b94,999",
    rating: "4.9",
    reviews: "128",
    badge: "BEST SELLER",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=90",
  },
  {
    name: "Amber Elixir",
    category: "Eau de Parfum",
    description: "Amber \u00b7 Vanilla \u00b7 Musk",
    price: "\u20b93,499",
    rating: "4.8",
    reviews: "96",
    badge: "SIGNATURE",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cd5d4c5b0e?auto=format&fit=crop&w=1000&q=90",
  },
  {
    name: "Velvet Musk",
    category: "Perfume",
    description: "White Musk \u00b7 Rose \u00b7 Sandalwood",
    price: "\u20b92,999",
    rating: "4.8",
    reviews: "84",
    badge: "",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=90",
  },
  {
    name: "Golden Oud",
    category: "Luxury Collection",
    description: "Oud \u00b7 Leather \u00b7 Woods",
    price: "\u20b95,499",
    rating: "5.0",
    reviews: "72",
    badge: "LIMITED",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=90",
  },
];

export default function BestSellersSection() {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();

  return (
    <section
      id="bestsellers"
      className="bg-[#f5f1e8] px-6 py-24 sm:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#b8945c]" />

            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#b8945c] sm:text-[10px]">
              Customer favourites
            </p>

            <span className="h-px w-8 bg-[#b8945c]" />
          </div>

          <h2 className="mt-6 font-serif text-[clamp(34px,4.5vw,60px)] font-normal tracking-[-0.035em] text-[#211c16]">
            Best sellers
          </h2>

          <p className="mt-4 max-w-[500px] text-xs leading-7 text-[#777066] sm:text-sm">
            Discover the fragrances our customers return to
            time and time again.
          </p>
        </div>

        {/* Products */}
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-16 lg:grid-cols-4 lg:gap-7">
          {bestSellers.map((product) => (
            <article key={product.name} className="group">
              {/* Product image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e1d3]">
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${product.image}')`,
                  }}
                />

                {/* Product badge */}
                {product.badge && (
                  <span className="absolute left-3 top-3 z-10 bg-[#f5f1e8] px-3 py-2 text-[8px] font-medium tracking-[0.16em] text-[#211c16] sm:left-4 sm:top-4 sm:text-[9px]">
                    {product.badge}
                  </span>
                )}

                {/* Hover gradient + Explore action */}
                <div className="absolute inset-x-0 bottom-0 translate-y-0 opacity-100 transition-all duration-500 ease-out md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <div className="relative bg-gradient-to-t from-[#211c16]/95 via-[#211c16]/70 to-transparent px-3 pb-5 pt-12 sm:px-4 sm:pb-6 sm:pt-16">

                    {/* Add to Cart - Centered */}
                    <button
                      type="button"
                      onClick={() => {
                        const cartProduct = allProducts.find(
                          (item) => item.name === product.name
                        );
                
                        if (cartProduct) {
                          addToCart(cartProduct);
                        }
                      }}
                      className="mx-auto inline-flex w-fit items-center justify-center gap-2 py-2 text-[8px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:text-[#d0b17c] sm:gap-3 sm:text-[10px]"
                    >
                      <span style={{ fontSize: "9px", lineHeight: "1" }}>
                        Add to cart
                      </span>
                    </button>

                    {/* Wishlist Heart - Bottom Right */}
                    <button
                      type="button"
                      onClick={() => {
                        const wishlistProduct = allProducts.find(
                          (item) => item.name === product.name
                        );

                        if (wishlistProduct) {
                          toggleWishlist(wishlistProduct);
                        }
                      }}
                      aria-label={
                        isInWishlist(product.id)
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      className="absolute bottom-5 right-4 flex h-9 w-9 items-center justify-center text-white transition-all duration-300 hover:text-[#d0b17c] sm:bottom-6 sm:right-5"
                    >
                      <Heart
                        size={18}
                        strokeWidth={1.5}
                        fill={
                          isInWishlist(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                  </div>
                </div>
              </div>

              {/* Product information */}
              <div className="pt-4 sm:pt-5">
                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-[#b8945c]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={10}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  <span className="text-[9px] text-[#777066]">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Name */}
                <h3 className="mt-2 font-serif text-lg font-normal text-[#211c16] sm:text-xl">
                  {product.name}
                </h3>

                {/* Category */}
                <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[#777066]">
                  {product.category}
                </p>

                {/* Notes */}
                <p className="mt-2 text-[10px] text-[#777066] sm:text-xs">
                  {product.notes}
                </p>

                {/* Price */}
                <p className="mt-3 text-xs font-medium tracking-wide text-[#211c16] sm:text-sm">
                  {formatPrice(product.price)}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* View all */}
        <div className="mt-14 flex justify-center">
            <a
                href="/products"
                className="group rounded-full inline-flex min-h-[48px] items-center justify-center gap-4 border border-[#211c16]/25 px-7 font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:border-[#b8945c] hover:bg-[#b8945c]"
                style={{ color: "#211c16" }}
            >
                <span className="text-[10px] leading-none" style={{ color: "#211c16" }}>
                View all fragrances
                </span>

                <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: "#211c16" }}
                />
            </a>
        </div>
      </div>
    </section>
  );
}
