"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartWishlistContextType = {
  cart: CartItem[];
  wishlist: Product[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  moveToCart: (productId: number) => void;
  clearCart: () => void;
  clearWishlist: () => void;
  isInWishlist: (productId: number) => boolean;
};

const CartWishlistContext =
  createContext<CartWishlistContextType | undefined>(undefined);

const CART_STORAGE_KEY = "arabian-perfumes-cart";
const WISHLIST_STORAGE_KEY = "arabian-perfumes-wishlist";

export function CartWishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load saved cart and wishlist from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);

      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }

      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
    } catch (error) {
      console.error("Failed to load cart/wishlist:", error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save cart and wishlist whenever they change
  useEffect(() => {
    if (!isInitialized) return;

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(wishlist),
    );
  }, [cart, wishlist, isInitialized]);

  const addToCart = (product: Product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId),
    );
  };

  const updateQuantity = (
    productId: number,
    quantity: number,
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((currentWishlist) => {
      const exists = currentWishlist.some(
        (item) => item.id === product.id,
      );

      if (exists) {
        return currentWishlist.filter(
          (item) => item.id !== product.id,
        );
      }

      return [...currentWishlist, product];
    });
  };

  const removeFromWishlist = (productId: number) => {
    setWishlist((currentWishlist) =>
      currentWishlist.filter((product) => product.id !== productId),
    );
  };

  const moveToCart = (productId: number) => {
    const product = wishlist.find(
      (item) => item.id === productId,
    );

    if (!product) return;

    addToCart(product);
    removeFromWishlist(productId);
  };

  const clearCart = () => setCart([]);
  const clearWishlist = () => setWishlist([]);

  const isInWishlist = (productId: number) =>
    wishlist.some((product) => product.id === productId);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const cartSubtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <CartWishlistContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        removeFromWishlist,
        moveToCart,
        clearCart,
        clearWishlist,
        isInWishlist,
      }}
    >
      {children}
    </CartWishlistContext.Provider>
  );
}

export function useCartWishlist() {
  const context = useContext(CartWishlistContext);

  if (!context) {
    throw new Error(
      "useCartWishlist must be used within CartWishlistProvider",
    );
  }

  return context;
}