"use client";

import { CartWishlistProvider as Provider } from "@/context/CartWishlistContext";
import type { ReactNode } from "react";

export default function CartWishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  return <Provider>{children}</Provider>;
}