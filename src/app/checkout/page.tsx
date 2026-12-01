"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { formatPrice } from "@/data/products";

type PaymentStatus = "idle" | "success" | "failed";

export default function CheckoutPage() {
  const { cart, cartCount, cartSubtotal, clearCart } = useCartWishlist();

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>("idle");
  const [orderId, setOrderId] = useState("");
  const [successfulOrderTotal, setSuccessfulOrderTotal] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const simulatePayment = async (result: "success" | "failed") => {
    if (isProcessing || cart.length === 0) return;

    setIsProcessing(true);
    setPaymentStatus("idle");
    setCheckoutError("");

    // Simulate payment processing delay
    await new Promise((resolve) => window.setTimeout(resolve, 1500));

    // Simulate failed payment
    if (result === "failed") {
      setIsProcessing(false);
      setPaymentStatus("failed");
      return;
    }

    try {
      // Create the order in the database
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: customer.fullName,
          customerEmail: customer.email,
          customerPhone: customer.phone,
          shippingAddress: customer.address,
          shippingCity: customer.city,
          shippingPostalCode: customer.postalCode,
          items: cart.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.order) {
        throw new Error(data.error || "Unable to create your order.");
      }

      // Use the order number returned by the database
      setOrderId(data.order.orderNumber);
      setSuccessfulOrderTotal(data.order.total);
      setPaymentStatus("success");

      // Clear cart only after order is successfully saved
      clearCart();
    } catch (error) {
      console.error("Checkout error:", error);

      setCheckoutError(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your order. Please try again."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  /* ---------------- PAYMENT SUCCESS ---------------- */

  if (paymentStatus === "success") {
    return (
      <main className="min-h-screen bg-[#f5f1e8] px-6 py-20 text-[#211c16] sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#b8945c]/40">
            <CheckCircle2
              size={36}
              strokeWidth={1.3}
              className="text-[#b8945c]"
            />
          </div>

          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-[#b8945c]">
            Payment successful · Test mode
          </p>

          <h1 className="mt-4 font-serif text-5xl font-normal sm:text-7xl">
            Thank you
          </h1>

          <p className="mt-6 text-sm leading-7 text-[#777066]">
            Your dummy payment was successful. Your order has been
            simulated successfully.
          </p>

          <div className="mt-10 border border-[#211c16]/10 bg-[#f0eadd] p-6 sm:p-8">
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#777066]">
              Simulated order number
            </p>

            <p className="mt-3 font-serif text-2xl tracking-wider">
              {orderId}
            </p>

            <div className="mt-6 border-t border-[#211c16]/10 pt-6">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#777066]">
                Order total
              </p>

              <p className="mt-2 font-serif text-3xl">
                {formatPrice(successfulOrderTotal)}
              </p>
            </div>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.15em] text-[#777066]">
            <Lock size={12} />
            No real payment was made
          </div>

          <div className="mt-6">
            <Link
              href="/products"
              className="mt-10 inline-flex items-center justify-center bg-[#f5f1e8] px-10 py-4 text-[9px] uppercase tracking-[0.2em] text-[#211c16] transition-colors hover:bg-[#211c16] hover:text-[#f5f1e8]"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /* ---------------- EMPTY CART ---------------- */

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#f5f1e8] px-6 py-24 text-center text-[#211c16]">
        <ShoppingBag
          size={36}
          strokeWidth={1}
          className="mx-auto text-[#b8945c]"
        />

        <h1 className="mt-8 font-serif text-4xl">
          Your cart is empty
        </h1>

        <p className="mt-4 text-sm text-[#777066]">
          Add fragrances to your cart before proceeding to checkout.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-flex bg-[#211c16] px-8 py-4 text-[9px] uppercase tracking-[0.2em] text-[#f5f1e8] transition-colors hover:bg-[#b8945c] hover:text-[#211c16]"
        >
          Explore fragrances
        </Link>
      </main>
    );
  }

  /* ---------------- CHECKOUT ---------------- */

  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#211c16]">
      {/* Page Header */}
      <section className="px-6 pb-10 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="mx-auto max-w-[1400px]">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#777066] transition-colors hover:text-[#b8945c]"
          >
            <ArrowLeft size={13} />
            Back to cart
          </Link>

          <div className="mt-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#b8945c]">
              Complete your selection
            </p>

            <h1 className="mt-4 font-serif text-[clamp(48px,7vw,90px)] font-normal leading-none tracking-[-0.04em]">
              Checkout
            </h1>
          </div>
        </div>
      </section>

      {/* Checkout Content */}
      <section className="px-6 pb-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 border-t border-[#211c16]/10 pt-8 lg:grid-cols-[minmax(0,1fr)_420px]">
          {/* Customer Details */}
          <div>
            <h2 className="font-serif text-3xl">
              Delivery information
            </h2>

            <p className="mt-3 text-xs leading-6 text-[#777066]">
              Enter your details for this simulated checkout.
            </p>

            <form
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
              onSubmit={(event) => event.preventDefault()}
            >
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-[9px] uppercase tracking-[0.15em] text-[#777066]"
                >
                  Full name
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={customer.fullName}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className="w-full border border-[#211c16]/15 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-[#a39a8c] focus:border-[#b8945c]"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[9px] uppercase tracking-[0.15em] text-[#777066]"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={customer.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full border border-[#211c16]/15 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-[#a39a8c] focus:border-[#b8945c]"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-[9px] uppercase tracking-[0.15em] text-[#777066]"
                >
                  Phone number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={customer.phone}
                  onChange={handleInputChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full border border-[#211c16]/15 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-[#a39a8c] focus:border-[#b8945c]"
                />
              </div>

              {/* Address */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="mb-2 block text-[9px] uppercase tracking-[0.15em] text-[#777066]"
                >
                  Delivery address
                </label>

                <textarea
                  id="address"
                  name="address"
                  required
                  autoComplete="street-address"
                  rows={3}
                  value={customer.address}
                  onChange={handleInputChange}
                  placeholder="House number, street, area..."
                  className="w-full resize-none border border-[#211c16]/15 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-[#a39a8c] focus:border-[#b8945c]"
                />
              </div>

              {/* City */}
              <div>
                <label
                  htmlFor="city"
                  className="mb-2 block text-[9px] uppercase tracking-[0.15em] text-[#777066]"
                >
                  City
                </label>

                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  autoComplete="address-level2"
                  value={customer.city}
                  onChange={handleInputChange}
                  placeholder="City"
                  className="w-full border border-[#211c16]/15 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-[#a39a8c] focus:border-[#b8945c]"
                />
              </div>

              {/* Postal Code */}
              <div>
                <label
                  htmlFor="postalCode"
                  className="mb-2 block text-[9px] uppercase tracking-[0.15em] text-[#777066]"
                >
                  Postal code
                </label>

                <input
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  required
                  autoComplete="postal-code"
                  value={customer.postalCode}
                  onChange={handleInputChange}
                  placeholder="Postal code"
                  className="w-full border border-[#211c16]/15 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-[#a39a8c] focus:border-[#b8945c]"
                />
              </div>
            </form>

            {/* Dummy Payment Testing */}
            <div className="mt-12 border-t border-[#211c16]/10 pt-8">
              <div className="flex items-center gap-3">
                <CreditCard
                  size={20}
                  strokeWidth={1.5}
                  className="text-[#b8945c]"
                />

                <h2 className="font-serif text-3xl">
                  Payment
                </h2>
              </div>

              <div className="mt-5 border border-[#b8945c]/30 bg-[#b8945c]/5 p-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#b8945c]">
                  Development test mode
                </p>

                <p className="mt-3 text-xs leading-6 text-[#777066]">
                  These payment buttons are for testing only.
                  No real money will be charged and no actual
                  payment provider is connected.
                </p>
              </div>

              {/* Failed Payment Message */}
              {paymentStatus === "failed" && (
                <div className="mt-5 flex gap-3 border border-red-700/20 bg-red-700/5 p-5">
                  <XCircle
                    size={20}
                    className="shrink-0 text-red-700"
                  />

                  <div>
                    <p className="text-xs font-medium text-red-700">
                      Simulated payment failed
                    </p>

                    <p className="mt-2 text-xs leading-6 text-[#777066]">
                      Your payment was unsuccessful. Your cart
                      has been preserved. Please try again.
                    </p>
                  </div>
                </div>
              )}

              {/* Order Creation Error */}
              {checkoutError && (
                <div className="mt-5 flex gap-3 border border-red-700/20 bg-red-700/5 p-5">
                  <XCircle size={20} className="shrink-0 text-red-700" />

                  <div>
                    <p className="text-xs font-medium text-red-700">
                      Order could not be completed
                    </p>

                    <p className="mt-2 text-xs leading-6 text-[#777066]">
                      {checkoutError}
                    </p>
                  </div>
                </div>
              )}

              {/* Processing Message */}
              {isProcessing && (
                <div className="mt-5 border border-[#b8945c]/30 p-5 text-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b8945c]">
                    Simulating payment...
                  </p>

                  <div className="mx-auto mt-4 h-1 w-32 overflow-hidden bg-[#211c16]/10">
                    <div className="h-full w-full animate-pulse bg-[#b8945c]" />
                  </div>
                </div>
              )}

              {/* Payment Buttons */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => simulatePayment("success")}
                  className="flex items-center justify-center gap-3 bg-[#211c16] px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-[#f5f1e8] transition-colors hover:bg-[#b8945c] hover:text-[#211c16] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <CheckCircle2 size={15} />
                  Simulate successful payment
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => simulatePayment("failed")}
                  className="flex items-center justify-center gap-3 border border-[#211c16]/20 px-6 py-5 text-[9px] uppercase tracking-[0.2em] transition-colors hover:border-red-700 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <XCircle size={15} />
                  Simulate failed payment
                </button>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.15em] text-[#777066]">
                <Lock size={12} />
                Dummy payment · No real money
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="border border-[#211c16]/10 p-6 sm:p-8">
              <h2 className="font-serif text-2xl">
                Order summary
              </h2>

              <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#777066]">
                {cartCount} {cartCount === 1 ? "item" : "items"}
              </p>

              <div className="mt-8 space-y-5">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#e9e1d3]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />

                      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#211c16] px-1 text-[9px] text-white">
                        {quantity}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[8px] uppercase tracking-[0.15em] text-[#b8945c]">
                        {product.category}
                      </p>

                      <h3 className="mt-1 font-serif text-lg leading-tight">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-xs text-[#777066]">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4 border-t border-[#211c16]/10 pt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777066]">
                    Subtotal
                  </span>

                  <span>{formatPrice(cartSubtotal)}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777066]">
                    Shipping
                  </span>

                  <span className="text-[#777066]">
                    Calculated later
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#211c16]/10 pt-6">
                <span className="text-[9px] uppercase tracking-[0.2em]">
                  Total
                </span>

                <span className="font-serif text-3xl">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>

              <p className="mt-4 text-[9px] leading-6 text-[#777066]">
                This is a test checkout. The displayed total
                does not include shipping or taxes.
              </p>
            </div>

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
      </section>
    </main>
  );
}