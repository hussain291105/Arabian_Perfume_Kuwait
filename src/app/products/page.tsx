"use client";

import { useMemo, useState } from "react";
import { products, formatPrice, type Product } from "@/data/products";
import {
  ArrowRight,
  ChevronDown,
  SlidersHorizontal,
  Heart,
  Star,
  X,
} from "lucide-react";
import { useCartWishlist } from "@/context/CartWishlistContext";

const occasionOptions = [
  "Casual",
  "Evening",
  "Everyday",
  "Gifting",
  "Gym",
  "Office",
  "Party",
  "Romantic",
  "Special Occasion",
  "Summer",
];

const categoryOptions = ["Perfume", "Perfume Gift Pack"];

const familyOptions = [
  "Aquatic",
  "Amber",
  "Citrus",
  "Floral",
  "Fresh",
  "Musk",
  "Spicy",
  "Woody",
];


function FilterGroup({
  title,
  options,
  selected,
  onToggle,
  expanded,
  onExpand,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
  expanded: boolean;
  onExpand: () => void;
}) {
  return (
    <div className="border-b border-[#211c16]/10 py-5">
      <button
        type="button"
        onClick={onExpand}
        className="flex w-full items-center justify-between"
      >
        <span className="font-serif text-sm text-[#211c16]">
          {title}
        </span>

        <ChevronDown
          size={14}
          className={`text-[#777066] transition-transform duration-300 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="mt-4 space-y-3">
          {options.map((option) => {
            const checked = selected.includes(option);

            return (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 text-xs text-[#777066] transition-colors hover:text-[#211c16]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(option)}
                  className="h-3.5 w-3.5 cursor-pointer accent-[#b8945c]"
                />

                <span>{option}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    cartCount,
    wishlist,
  } = useCartWishlist();

  const [selectedOccasions, setSelectedOccasions] =
    useState<string[]>([]);

  const [selectedCategories, setSelectedCategories] =
    useState<string[]>([]);

  const [selectedFamilies, setSelectedFamilies] =
    useState<string[]>([]);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(6000);

  const [sortBy, setSortBy] = useState("featured");

  const [occasionExpanded, setOccasionExpanded] =
    useState(true);

  const [categoryExpanded, setCategoryExpanded] =
    useState(true);

  const [familyExpanded, setFamilyExpanded] =
    useState(true);

  const [priceExpanded, setPriceExpanded] =
    useState(true);

  const [mobileFiltersOpen, setMobileFiltersOpen] =
    useState(false);

  const toggleFilter = (
    value: string,
    selected: string[],
    setter: (value: string[]) => void,
  ) => {
    setter(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  };

  const clearFilters = () => {
    setSelectedOccasions([]);
    setSelectedCategories([]);
    setSelectedFamilies([]);
    setMinPrice(0);
    setMaxPrice(6000);
  };

  const activeFilterCount =
    selectedOccasions.length +
    selectedCategories.length +
    selectedFamilies.length +
    (minPrice > 0 ? 1 : 0) +
    (maxPrice < 6000 ? 1 : 0);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedOccasions.length > 0) {
      result = result.filter((product) =>
        product.occasions.some((occasion) =>
          selectedOccasions.includes(occasion),
        ),
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category),
      );
    }

    if (selectedFamilies.length > 0) {
      result = result.filter((product) =>
        selectedFamilies.includes(product.family),
      );
    }

    result = result.filter(
      (product) =>
        product.price >= minPrice &&
        product.price <= maxPrice,
    );

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating) - Number(a.rating),
      );
    }

    return result;
  }, [
    selectedOccasions,
    selectedCategories,
    selectedFamilies,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const filtersContent = (
    <div>
      {/* Filter header */}
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-3">
          <SlidersHorizontal
            size={16}
            strokeWidth={1.5}
            className="text-[#b8945c]"
          />

          <h2 className="text-[10px] font-medium uppercase tracking-[0.2em]">
            Filters
          </h2>
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-[9px] uppercase tracking-[0.12em] text-[#b8945c] hover:text-[#211c16]"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Occasion */}
      <FilterGroup
        title="Occasion"
        options={occasionOptions}
        selected={selectedOccasions}
        onToggle={(value) =>
          toggleFilter(
            value,
            selectedOccasions,
            setSelectedOccasions,
          )
        }
        expanded={occasionExpanded}
        onExpand={() => setOccasionExpanded(!occasionExpanded)}
      />

      {/* Category */}
      <FilterGroup
        title="Category / Type"
        options={categoryOptions}
        selected={selectedCategories}
        onToggle={(value) =>
          toggleFilter(
            value,
            selectedCategories,
            setSelectedCategories,
          )
        }
        expanded={categoryExpanded}
        onExpand={() =>
          setCategoryExpanded(!categoryExpanded)
        }
      />

      {/* Fragrance Family */}
      <FilterGroup
        title="Fragrance Family"
        options={familyOptions}
        selected={selectedFamilies}
        onToggle={(value) =>
          toggleFilter(
            value,
            selectedFamilies,
            setSelectedFamilies,
          )
        }
        expanded={familyExpanded}
        onExpand={() => setFamilyExpanded(!familyExpanded)}
      />

      {/* Price Filter */}
      <div className="border-t border-[#211c16]/10 pt-5">
        <button
          type="button"
          onClick={() => setPriceExpanded(!priceExpanded)}
          className="flex w-full items-center justify-between"
        >
          <span className="font-serif text-base">Price</span>

          <ChevronDown
            size={18}
            className={`transition-transform duration-300 ${
              priceExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        {priceExpanded && (
          <div className="mt-5">
            {/* Dual Range Slider */}
            <div className="relative mx-2 h-8">
              {/* Track */}
              <div
                className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#d0d0d0]"
                style={{
                  background: `linear-gradient(to right,
                    #d0d0d0 0%,
                    #d0d0d0 ${(minPrice / 6400) * 100}%,
                    #211c16 ${(minPrice / 6400) * 100}%,
                    #211c16 ${(maxPrice / 6400) * 100}%,
                    #d0d0d0 ${(maxPrice / 6400) * 100}%,
                    #d0d0d0 100%)`,
                }}
              />

              {/* Minimum slider */}
              <input
                type="range"
                min={0}
                max={6400}
                step={100}
                value={minPrice}
                onChange={(event) =>
                  setMinPrice(
                    Math.min(Number(event.target.value), maxPrice),
                  )
                }
                className="price-range-thumb absolute inset-0 w-full"
                style={{
                  zIndex: minPrice >= maxPrice - 300 ? 5 : 3,
                }}
                aria-label="Minimum price"
              />

              {/* Maximum slider */}
              <input
                type="range"
                min={0}
                max={6400}
                step={100}
                value={maxPrice}
                onChange={(event) =>
                  setMaxPrice(
                    Math.max(Number(event.target.value), minPrice),
                  )
                }
                className="price-range-thumb absolute inset-0 w-full"
                style={{
                  zIndex: minPrice >= maxPrice - 300 ? 3 : 5,
                }}
                aria-label="Maximum price"
              />
            </div>

            {/* Price inputs */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div>
                <p className="mb-1 text-xs text-[#777066]">
                  From
                </p>

                <div className="flex h-10 items-center gap-2 border border-[#211c16]/20 px-3">
                  <span className="text-sm">₹</span>

                  <span className="text-sm">
                    {minPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div>
                <p className="mb-1 text-xs text-[#777066]">
                  To
                </p>

                <div className="flex h-10 items-center gap-2 border border-[#211c16]/20 px-3">
                  <span className="text-xs">₹</span>

                  <span className="text-xs">
                    {maxPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reset filters */}
      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="mt-6 w-full border border-[#211c16]/20 py-3 text-[9px] uppercase tracking-[0.2em] transition-colors hover:border-[#b8945c] hover:text-[#b8945c]"
        >
          Reset filters
        </button>
      )}
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#211c16]">
      {/* Page Header */}
      <section className="px-6 pb-12 pt-16 sm:px-10 sm:pb-16 sm:pt-20 lg:px-16">
        <div className="mx-auto max-w-[1600px]">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#777066]">
            <a
              href="/"
              className="transition-colors hover:text-[#b8945c]"
            >
              Home
            </a>

            <span>/</span>

            <span className="text-[#211c16]">
              Fragrances
            </span>
          </div>

          {/* Heading */}
          <div className="mt-10 max-w-[800px]">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#b8945c]">
              Discover your signature
            </p>

            <h1 className="mt-5 font-serif text-[clamp(48px,7vw,100px)] font-normal leading-[0.95] tracking-[-0.04em]">
              All fragrances

              <span className="block italic text-[#b8945c]">
                beautifully composed.
              </span>
            </h1>

            <p className="mt-7 max-w-[600px] text-sm leading-7 text-[#777066] sm:text-base sm:leading-8">
              Explore our collection of distinctive fragrances,
              thoughtfully crafted to accompany every mood,
              moment and memory.
            </p>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section className="px-6 pb-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1600px]">
          {/* Toolbar */}
          <div className="border-y border-[#211c16]/10 py-5">
            <div className="flex items-center justify-between gap-4">
              {/* Mobile filter button */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center gap-3 border border-[#211c16]/15 px-4 py-3 text-[10px] uppercase tracking-[0.15em] transition-colors hover:border-[#b8945c]"
              >
                <SlidersHorizontal size={15} />

                <span style={{ fontSize: "9px", lineHeight: "1" }}>
                  Filters
                </span>

                {activeFilterCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b8945c] px-1 text-[9px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Results */}
              <p className="text-[9px] uppercase tracking-[0.12em] text-[#777066] sm:text-[10px]">
                Showing {filteredProducts.length} of {products.length} fragrances
              </p>

              {/* Sorting */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value)
                  }
                  className="appearance-none border border-[#211c16]/15 bg-transparent py-3 pl-3 pr-8 text-[9px] uppercase tracking-[0.12em] outline-none transition-colors hover:border-[#b8945c] focus:border-[#b8945c]"
                >
                  <option value="featured">Featured</option>

                  <option value="price-low">
                    Price: Low to High
                  </option>

                  <option value="price-high">
                    Price: High to Low
                  </option>

                  <option value="rating">
                    Highest Rated
                  </option>
                </select>

                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>

          {/* Main layout */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-8">
                {filtersContent}

                {/* Desktop Filter Actions */}
                <div className="mt-6 grid gap-3 border-t border-[#211c16]/10 pt-5">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="border border-[#211c16]/20 py-3 text-[9px] uppercase tracking-[0.15em] transition-colors hover:border-[#b8945c]"
                  >
                    <span style={{ fontSize: "9px", lineHeight: "1" }}>
                      Reset
                    </span>
                  </button>
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div id="product-grid">
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden bg-[#e9e1d3]">
                      <div className="aspect-[3/4] overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      {/* Badge */}
                      {product.badge && (
                        <span className="absolute left-3 top-3 bg-[#211c16] px-3 py-2 text-[8px] font-medium uppercase tracking-[0.15em] text-white sm:left-4 sm:top-4">
                          {product.badge}
                        </span>
                      )}

                      {/* Image overlay — visible only on image hover */}
                      <div className="absolute inset-x-0 bottom-0 translate-y-0 opacity-100 transition-all duration-500 ease-out md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                        <div className="relative bg-gradient-to-t from-[#211c16]/95 via-[#211c16]/70 to-transparent px-3 pb-5 pt-12 sm:px-4 sm:pb-6 sm:pt-16">

                          {/* Add to Cart - Centered */}
                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            className="mx-auto inline-flex w-fit items-center justify-center gap-2 py-2 text-[10px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:text-[#d0b17c] sm:text-xs"
                          >
                            <span style={{ fontSize: "8px", lineHeight: "1" }}>
                              Add to cart
                            </span>
                          </button>

                          {/* Wishlist Heart - Bottom Right */}
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product)}
                            aria-label={
                              isInWishlist(product.id)
                                ? `Remove ${product.name} from wishlist`
                                : `Add ${product.name} to wishlist`
                            }
                            className="absolute bottom-5 right-4 flex h-5 w-5 items-center justify-center text-white transition-all duration-300 hover:text-[#d0b17c] sm:bottom-6 sm:right-5"
                          >
                            <Heart
                              size={18}
                              strokeWidth={1.5}
                              fill={isInWishlist(product.id) ? "currentColor" : "none"}
                              className="transition-all duration-300"
                            />
                          </button>

                        </div>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="pt-4">
                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        <Star
                          size={10}
                          fill="#b8945c"
                          stroke="#b8945c"
                        />

                        <span className="text-[9px] font-medium">
                          {product.rating}
                        </span>

                        <span className="text-[9px] text-[#777066]">
                          ({product.reviews})
                        </span>
                      </div>

                      {/* Name */}
                      <h2 className="mt-2 font-serif text-lg font-normal sm:text-xl">
                        {product.name}
                      </h2>

                      {/* Category */}
                      <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[#777066]">
                        {product.category}
                      </p>

                      {/* Notes */}
                      <p className="mt-2 text-[10px] leading-5 text-[#777066]">
                        {product.notes}
                      </p>

                      {/* Price */}
                      <p className="mt-3 text-xs font-medium tracking-wide">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Empty State */}
              {filteredProducts.length === 0 && (
                <div className="py-24 text-center">
                  <h2 className="font-serif text-3xl">
                    No fragrances found
                  </h2>

                  <p className="mt-3 text-sm text-[#777066]">
                    Try adjusting your filters to discover more fragrances.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 border-b border-[#b8945c] pb-2 text-[9px] uppercase tracking-[0.2em]"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          {/* Drawer */}
          <div className="absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col bg-[#f5f1e8]">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#211c16]/10 px-6 py-5">
              <h2 className="font-serif text-xl">
                Filters
              </h2>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center border border-[#211c16]/15"
              >
                <X size={16} />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {filtersContent}
            </div>

            {/* Drawer Footer */}
            <div className="grid gap-3 border-t border-[#211c16]/10 p-6">
              <button
                type="button"
                onClick={clearFilters}
                className="border border-[#211c16]/20 py-4 text-[5px] uppercase tracking-[0.2em]"
              >
                <span style={{ fontSize: "10px", lineHeight: "1" }}>
                  Reset
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}