import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import CartWishlistProvider from "@/components/CartWishlistProvider";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arabian Perfumes | The Art of Arabian Perfumery",
  description:
    "Discover exquisite Arabian fragrances, oud, amber, musk and signature perfumes crafted for unforgettable moments.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body>
        <CartWishlistProvider>
          <SiteHeader />
          {children}
        </CartWishlistProvider>
      </body>
    </html>
  );
}