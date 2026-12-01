import Link from "next/link";
import { auth, signOut } from "@/auth";
import {
  ArrowRight,
  ArrowLeft,
  UserRound,
  ShieldCheck,
  Package,
  Heart,
  LogOut,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import AuthForm from "@/components/account/AuthForm";

export default async function AccountPage() {
  const session = await auth();
  const user = session?.user;
  const orders = user?.google_id
    ? await prisma.order.findMany({
        where: {
          userGoogleId: user.google_id,
        },
        include: {
          items: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      })
    : [];

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/account" });
  }

  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "AP";

  return (
    <main
      className={`min-h-screen text-[#202124] ${
        user ? "bg-[#F5F1E8]" : "bg-[#EEF3F8]"
      }`}
    >
      {/* Page Header - only show for signed-in users */}
      {user && (
        <section className="border-b border-[#D8CBB8]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:px-16">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-[#B8945C]">
                  Arabian Perfumes
                </p>

                <h1 className="mt-4 font-serif text-6xl font-light tracking-tight text-[#211C16] md:text-7xl">
                  My Account
                </h1>

                <p className="mt-2 text-[#777066]">
                  Your personal space to discover, manage and revisit your favourite fragrances.
                </p>
              </div>

              <Link
                href="/"
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full border border-[#B8945C] px-7 py-4 text-sm tracking-wide transition-all duration-300 hover:bg-[#D0B17C] hover:text-[#211C16]"
              >
                <ArrowLeft
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                Return to Main Page
              </Link>
            </div>
          </div>
        </section>
      )}

      <section
        className={`mx-auto ${
          user
            ? "max-w-7xl px-6 py-12 md:px-12 md:py-20"
            : "w-full p-0"
        }`}
      >
        {!user ? (
          <div className="flex min-h-screen items-start justify-center px-3 py-4 md:min-h-[calc(100vh-130px)] md:items-center md:px-5 md:py-12">
            <div className="grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-sm md:min-h-[580px] md:grid-cols-2 md:rounded-[28px]">
              {/* Left side - Brand */}
              <div className="relative flex flex-col justify-center overflow-hidden bg-[#211C16] px-6 py-8 text-[#F5F1E8] md:px-14 md:py-12 lg:px-16">
                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#B8945C]/20" />
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#B8945C]/20" />

                <p className="text-xs uppercase tracking-[0.3em] text-[#D0B17C]">
                  Arabian Perfumes
                </p>

                <h1 className="mt-5 font-serif text-4xl font-light leading-[1.15] md:mt-8 md:text-6xl md:leading-tight">
                  Discover
                  <br />
                  Your Signature
                  <br />
                  Scent.
                </h1>

                <p className="mt-5 max-w-md text-sm leading-6 text-[#C5BBAE] md:mt-8 md:leading-7">
                  Enter a world of timeless fragrances, exquisite ingredients
                  and unforgettable scent experiences.
                </p>

                <div className="mt-7 h-px w-16 bg-[#B8945C] md:mt-12 md:w-20" />
              </div>

              {/* Right side - Authentication */}
              <div className="flex flex-col justify-center px-6 py-8 md:px-14 md:py-12 lg:px-16">
                <AuthForm />

                <div className="mt-6 border-t border-[#E8EAED] pt-4 md:mt-8 md:pt-6">
                  <p className="text-xs leading-6 text-[#5F6368]">
                    By continuing, you agree to Arabian Perfumes&apos; Terms
                    of Service and Privacy Policy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Signed-in Account */
          <div className="mx-auto max-w-5xl space-y-8">
            {/* Profile Header */}
            <div className="overflow-hidden border border-[#D8CBB8] bg-[#FFFDF9]">
              <div className="bg-[#211C16] px-8 py-10 text-[#F5F1E8] md:px-12">
                <p className="text-xs tracking-[0.3em] uppercase text-[#D0B17C]">
                  Account Overview
                </p>

                <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={`${user.name ?? "User"} profile`}
                      referrerPolicy="no-referrer"
                      className="h-24 w-24 rounded-full border-2 border-[#D0B17C] object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#D0B17C] bg-[#3A3025] font-serif text-3xl text-[#D0B17C]">
                      {initials}
                    </div>
                  )}

                  <div>
                    <h2 className="font-serif text-3xl font-light">
                      Welcome, {user.name || "Fragrance Lover"}
                    </h2>

                    <p className="mt-2 text-sm text-[#C5BBAE]">
                      {user.email}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 border border-[#D0B17C]/40 px-3 py-1.5 text-xs text-[#D0B17C]">
                      <img
                        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                        alt="Google"
                        className="h-4 w-4"
                        referrerPolicy="no-referrer"
                      />

                      Google Account
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Profile Details */}
              <div className="p-8 md:p-12">
                <div className="mb-8">
                  <p className="text-xs tracking-[0.25em] uppercase text-[#B8945C]">
                    Personal Information
                  </p>

                  <h3 className="mt-3 font-serif text-2xl font-light">
                    Your Profile Details
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="border border-[#E9E1D3] p-5">
                    <p className="text-xs tracking-wider uppercase text-[#777066]">
                      Full Name
                    </p>
                    <p className="mt-2 text-sm font-medium">
                      {user.name || "Not available"}
                    </p>
                  </div>

                  {/* First Name */}
                  <div className="border border-[#E9E1D3] p-5">
                    <p className="text-xs tracking-wider uppercase text-[#777066]">
                      First Name
                    </p>
                    <p className="mt-2 text-sm font-medium">
                      {user.given_name || "Not available"}
                    </p>
                  </div>

                  {/* Last Name */}
                  <div className="border border-[#E9E1D3] p-5">
                    <p className="text-xs tracking-wider uppercase text-[#777066]">
                      Last Name
                    </p>
                    <p className="mt-2 text-sm font-medium">
                      {user.family_name || "Not available"}
                    </p>
                  </div>

                  {/* Email */}
                  <div className="border border-[#E9E1D3] p-5">
                    <p className="text-xs tracking-wider uppercase text-[#777066]">
                      Email Address
                    </p>
                    <p className="mt-2 break-all text-sm font-medium">
                      {user.email || "Not available"}
                    </p>
                  </div>

                  {/* Email Verification */}
                  <div className="border border-[#E9E1D3] p-5">
                    <p className="text-xs tracking-wider uppercase text-[#777066]">
                      Email Verification
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      {user.email_verified ? (
                        <>
                          <ShieldCheck size={16} className="text-green-700" />
                          <span className="text-sm font-medium text-green-700">
                            Verified
                          </span>
                        </>
                      ) : (
                        <span className="text-sm font-medium text-[#777066]">
                          Not verified
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Sign-in Provider */}
                  <div className="border border-[#E9E1D3] p-5">
                    <p className="text-xs tracking-wider uppercase text-[#777066]">
                      Sign-in Provider
                    </p>
                    <p className="mt-2 text-sm font-medium">Google</p>
                  </div>

                  {/* Google Account ID */}
                  <div className="border border-[#E9E1D3] p-5 sm:col-span-2">
                    <p className="text-xs tracking-wider uppercase text-[#777066]">
                      Google Account ID
                    </p>
                    <p className="mt-2 break-all font-mono text-xs font-medium">
                      {user.google_id || "Not available"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Order History */}
            <section className="border border-[#D8CBB8] bg-[#FFFDF9]">
              <div className="border-b border-[#E9E1D3] px-8 py-8 md:px-12">
                <p className="text-xs tracking-[0.25em] uppercase text-[#B8945C]">
                  Your Purchases
                </p>

                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-serif text-3xl font-light">
                      Order History
                    </h3>

                    <p className="mt-2 text-sm text-[#777066]">
                      Review your fragrance purchases and order details.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs text-[#777066]">
                    <Package size={15} className="text-[#B8945C]" />
                    {orders.length} {orders.length === 1 ? "Order" : "Orders"}
                  </span>
                </div>
              </div>

              <div className="p-8 md:px-12">
                {orders.length === 0 ? (
                  <div className="py-12 text-center">
                    <Package
                      size={32}
                      strokeWidth={1}
                      className="mx-auto text-[#B8945C]"
                    />

                    <h4 className="mt-5 font-serif text-xl font-light">
                      No orders yet
                    </h4>

                    <p className="mt-3 text-sm leading-6 text-[#777066]">
                      Your fragrance purchases will appear here once you complete
                      your first order.
                    </p>

                    <Link
                      href="/products"
                      className="group mt-6 inline-flex items-center gap-3 border border-[#B8945C] px-6 py-3 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-[#D0B17C]"
                    >
                      Explore fragrances
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <article
                        key={order.id}
                        className="border border-[#E9E1D3]"
                      >
                        {/* Order Header */}
                        <div className="flex flex-col gap-5 border-b border-[#E9E1D3] bg-[#F5F1E8] p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
                          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.15em] text-[#777066]">
                                Order Number
                              </p>

                              <p className="mt-2 font-mono text-xs font-medium">
                                {order.orderNumber}
                              </p>
                            </div>

                            <div>
                              <p className="text-[10px] uppercase tracking-[0.15em] text-[#777066]">
                                Order Date
                              </p>

                              <p className="mt-2 text-sm">
                                {order.createdAt.toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </p>
                            </div>

                            <div>
                              <p className="text-[10px] uppercase tracking-[0.15em] text-[#777066]">
                                Total Amount
                              </p>

                              <p className="mt-2 text-sm font-medium">
                                {order.currency}{" "}
                                {order.total.toLocaleString("en-IN")}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <span className="inline-flex items-center border border-green-700/20 bg-green-700/5 px-3 py-1.5 text-[10px] uppercase tracking-wider text-green-700">
                              Payment {order.paymentStatus}
                            </span>

                            <span className="inline-flex items-center border border-[#B8945C]/30 bg-[#B8945C]/5 px-3 py-1.5 text-[10px] uppercase tracking-wider text-[#8A6B3E]">
                              {order.orderStatus}
                            </span>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="divide-y divide-[#E9E1D3]">
                          {order.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex gap-4 p-5 md:p-6"
                            >
                              {item.productImage ? (
                                <img
                                  src={item.productImage}
                                  alt={item.productName}
                                  className="h-24 w-20 shrink-0 object-cover"
                                />
                              ) : (
                                <div className="flex h-24 w-20 shrink-0 items-center justify-center bg-[#F5F1E8]">
                                  <Package
                                    size={24}
                                    className="text-[#B8945C]"
                                  />
                                </div>
                              )}

                              <div className="flex flex-1 flex-col justify-center">
                                <h4 className="font-serif text-lg font-light">
                                  {item.productName}
                                </h4>

                                <p className="mt-2 text-xs text-[#777066]">
                                  Quantity: {item.quantity}
                                </p>

                                <p className="mt-1 text-xs text-[#777066]">
                                  Unit Price: {order.currency}{" "}
                                  {item.price.toLocaleString("en-IN")}
                                </p>
                              </div>

                              <div className="flex items-center">
                                <p className="text-sm font-medium">
                                  {order.currency}{" "}
                                  {item.lineTotal.toLocaleString("en-IN")}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Order Footer */}
                        <div className="border-t border-[#E9E1D3] px-5 py-4 md:px-6">
                          <div className="flex flex-col gap-2 text-xs text-[#777066] sm:flex-row sm:items-center sm:justify-between">
                            <p>
                              {order.items.reduce(
                                (total, item) => total + item.quantity,
                                0
                              )}{" "}
                              item(s) in this order
                            </p>

                            <p>
                              Order Total:{" "}
                              <span className="font-medium text-[#211C16]">
                                {order.currency}{" "}
                                {order.total.toLocaleString("en-IN")}
                              </span>
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Sign Out */}
            <div className="flex flex-col gap-4 border border-[#D8CBB8] bg-[#FFFDF9] p-8 sm:flex-row sm:items-center sm:justify-between md:px-12">
              <div>
                <h3 className="font-serif text-lg">
                  Sign out of your account
                </h3>
                <p className="mt-1 text-sm text-[#777066]">
                  You can sign back in anytime.
                </p>
              </div>

              <form action={handleSignOut}>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-3 border border-[#D8CBB8] px-6 py-3 text-sm transition-colors hover:border-[#B8945C] hover:bg-[#F5F1E8]"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}