"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { formatPrice } from "@/data/products";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCartWishlist();

  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#211c16]">
      {/* Header */}
      <section className="px-6 pb-10 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="mx-auto max-w-[1400px]">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#777066] transition-colors hover:text-[#b8945c]"
          >
            <ArrowLeft size={13} />
            Continue shopping
          </Link>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#b8945c]">
                Your selection
              </p>

              <h1 className="mt-4 font-serif text-[clamp(48px,7vw,90px)] font-normal leading-none tracking-[-0.04em]">
                Shopping cart
              </h1>
            </div>

            <p className="pb-2 text-xs text-[#777066]">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </p>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="px-6 pb-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1400px]">
          {cart.length === 0 ? (
            /* Empty Cart */
            <div className="border-t border-[#211c16]/10 py-24 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#b8945c]/30">
                <ShoppingBag
                  size={28}
                  strokeWidth={1}
                  className="text-[#b8945c]"
                />
              </div>

              <h2 className="mt-8 font-serif text-3xl sm:text-4xl">
                Your cart is empty
              </h2>

              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#777066]">
                Discover fragrances that capture your personality
                and make every moment unforgettable.
              </p>

              <Link
                href="/products"
                className="mt-8 rounded-full inline-flex items-center justify-center gap-3 bg-[#211c16] px-8 py-4 !text-[#f5f1e8] transition-colors hover:bg-[#b8945c] hover:!text-[#211c16]"
              >
                <span className="!text-[#f5f1e8] text-[9px] uppercase tracking-[0.2em] hover:!text-[#211c16]">
                  Explore fragrances
                </span>
                <ArrowLeft
                  size={13}
                  className="rotate-180 !text-[#f5f1e8] transition-colors hover:!text-[#211c16]"
                />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 border-t border-[#211c16]/10 pt-8 lg:grid-cols-[minmax(0,1fr)_380px]">
              {/* Cart Items */}
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-[#211c16]/10 pb-4">
                  <h2 className="text-[10px] uppercase tracking-[0.2em]">
                    Your items
                  </h2>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[9px] uppercase tracking-[0.15em] text-[#777066] transition-colors hover:text-red-700"
                  >
                    Clear cart
                  </button>
                </div>

                <div className="divide-y divide-[#211c16]/10">
                  {cart.map(({ product, quantity }) => (
                    <article
                      key={product.id}
                      className="flex gap-4 py-6 sm:gap-6"
                    >
                      {/* Product Image */}
                      <Link
                        href="/products"
                        className="h-[130px] w-[100px] shrink-0 overflow-hidden bg-[#e9e1d3] sm:h-[170px] sm:w-[130px]"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </Link>

                      {/* Product Information */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[8px] uppercase tracking-[0.15em] text-[#b8945c]">
                              {product.category}
                            </p>

                            <h3 className="mt-2 font-serif text-xl sm:text-2xl">
                              {product.name}
                            </h3>

                            <p className="mt-2 text-[10px] leading-5 text-[#777066]">
                              {product.notes}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name} from cart`}
                            className="shrink-0 p-2 text-[#777066] transition-colors hover:text-red-700"
                          >
                            <Trash2 size={15} strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                          {/* Quantity */}
                          <div className="flex h-9 items-center border border-[#211c16]/20">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex h-full w-9 items-center justify-center transition-colors hover:bg-[#211c16]/5"
                            >
                              <Minus size={12} />
                            </button>

                            <span className="flex h-full min-w-9 items-center justify-center text-xs">
                              {quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="flex h-full w-9 items-center justify-center transition-colors hover:bg-[#211c16]/5"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="text-[9px] text-[#777066]">
                              {formatPrice(product.price)} each
                            </p>

                            <p className="mt-1 text-sm font-medium">
                              {formatPrice(product.price * quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <aside className="lg:sticky lg:top-8 lg:self-start">
                <div className="border border-[#211c16]/10 p-6 sm:p-8">
                  <h2 className="font-serif text-2xl">
                    Order summary
                  </h2>

                  <div className="mt-8 space-y-4 border-b border-[#211c16]/10 pb-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#777066]">
                        Subtotal ({cartCount} items)
                      </span>

                      <span>{formatPrice(cartSubtotal)}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#777066]">
                        Shipping
                      </span>

                      <span className="text-[#777066]">
                        Calculated at checkout
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.15em]">
                      Subtotal
                    </span>

                    <span className="font-serif text-2xl">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>

                  <p className="mt-4 text-[10px] leading-6 text-[#777066]">
                    Taxes and shipping charges will be calculated
                    during checkout.
                  </p>

                  <Link
                    href="/checkout"
                    className="mt-8 flex w-full items-center justify-center bg-[#b8945c] py-4 text-[9px] uppercase tracking-[0.2em] text-[#211c16] transition-colors hover:bg-[#d4b98c] hover:text-[#211c16]"
                  >
                    Proceed to checkout
                  </Link>

                  <Link
                    href="/products"
                    className="mt-4 flex w-full items-center justify-center border border-[#211c16]/20 py-4 text-[9px] uppercase tracking-[0.2em] transition-colors hover:border-[#b8945c] hover:text-[#b8945c]"
                  >
                    Continue shopping
                  </Link>
                </div>

                {/* Brand Note */}
                <div className="mt-6 border-l border-[#b8945c] pl-5">
                  <p className="font-serif text-lg italic text-[#b8945c]">
                    A fragrance for every memory.
                  </p>

                  <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#777066]">
                    Arabian Perfumes
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}