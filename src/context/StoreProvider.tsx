"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { brand } from "@/config/brand";
import { getProductById } from "@/lib/catalog";
import type { CartItem } from "@/types/catalog";

type AddResult = { ok: true } | { ok: false; message: string };

type Store = {
  cart: CartItem[];
  wishlist: string[];
  hydrated: boolean;
  cartCount: number;
  addToCart: (item: CartItem) => AddResult;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartOpen: boolean;
  wishlistOpen: boolean;
  searchOpen: boolean;
  mobileOpen: boolean;
  quickViewSlug: string | null;
  openCart: () => void;
  closeCart: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMobile: () => void;
  closeMobile: () => void;
  openQuickView: (slug: string) => void;
  closeQuickView: () => void;
  closeOverlays: () => void;
};

const StoreContext = createContext<Store | null>(null);

function sameLine(line: CartItem, productId: string, size: string, color: string) {
  return line.productId === productId && line.size === size && line.color === color;
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as CartItem;
  return (
    typeof item.productId === "string" &&
    typeof item.size === "string" &&
    typeof item.color === "string" &&
    typeof item.quantity === "number" &&
    Boolean(getProductById(item.productId))
  );
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickViewSlug, setQuickViewSlug] = useState<string | null>(null);

  useEffect(() => {
    // localStorage is read after mount so the server and the first client render stay identical.
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      const cartRaw = localStorage.getItem(brand.storage.cart);
      const wishRaw = localStorage.getItem(brand.storage.wishlist);
      if (cartRaw) {
        const parsed: unknown = JSON.parse(cartRaw);
        if (Array.isArray(parsed)) setCart(parsed.filter(isCartItem));
      }
      if (wishRaw) {
        const parsed: unknown = JSON.parse(wishRaw);
        if (Array.isArray(parsed)) {
          setWishlist(parsed.filter((id): id is string => typeof id === "string" && Boolean(getProductById(id))));
        }
      }
    } catch {
      localStorage.removeItem(brand.storage.cart);
      localStorage.removeItem(brand.storage.wishlist);
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(brand.storage.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(brand.storage.wishlist, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const overlayOpen = cartOpen || wishlistOpen || searchOpen || mobileOpen || Boolean(quickViewSlug);

  useEffect(() => {
    document.body.style.overflow = overlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  const closeOverlays = useCallback(() => {
    setCartOpen(false);
    setWishlistOpen(false);
    setSearchOpen(false);
    setMobileOpen(false);
    setQuickViewSlug(null);
  }, []);

  const openCart = useCallback(() => {
    setWishlistOpen(false);
    setSearchOpen(false);
    setMobileOpen(false);
    setQuickViewSlug(null);
    setCartOpen(true);
  }, []);

  const openWishlist = useCallback(() => {
    setCartOpen(false);
    setSearchOpen(false);
    setMobileOpen(false);
    setQuickViewSlug(null);
    setWishlistOpen(true);
  }, []);

  const openSearch = useCallback(() => {
    setCartOpen(false);
    setWishlistOpen(false);
    setMobileOpen(false);
    setQuickViewSlug(null);
    setSearchOpen(true);
  }, []);

  const openMobile = useCallback(() => {
    setCartOpen(false);
    setWishlistOpen(false);
    setSearchOpen(false);
    setQuickViewSlug(null);
    setMobileOpen(true);
  }, []);

  const openQuickView = useCallback((slug: string) => {
    setCartOpen(false);
    setWishlistOpen(false);
    setSearchOpen(false);
    setMobileOpen(false);
    setQuickViewSlug(slug);
  }, []);

  const addToCart = useCallback((item: CartItem): AddResult => {
    const product = getProductById(item.productId);
    if (!product) return { ok: false, message: "This piece is no longer in the catalogue." };
    if (product.stock <= 0) return { ok: false, message: "This piece is sold out." };
    if (!item.size || !product.sizes.includes(item.size)) {
      return { ok: false, message: "Select a size to continue." };
    }
    if (!item.color || !product.colors.some((color) => color.name === item.color)) {
      return { ok: false, message: "Select a colour to continue." };
    }
    const quantity = Math.max(1, Math.floor(item.quantity || 1));
    let blocked: string | null = null;
    setCart((current) => {
      const existing = current.find((line) => sameLine(line, item.productId, item.size, item.color));
      const nextQty = (existing?.quantity ?? 0) + quantity;
      if (nextQty > product.stock) {
        blocked = `Only ${product.stock} available for this size and colour.`;
        return current;
      }
      blocked = null;
      if (!existing) {
        return [...current, { productId: item.productId, size: item.size, color: item.color, quantity }];
      }
      return current.map((line) =>
        sameLine(line, item.productId, item.size, item.color) ? { ...line, quantity: nextQty } : line,
      );
    });
    if (blocked) return { ok: false, message: blocked };
    return { ok: true };
  }, []);

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart((current) => current.filter((line) => !sameLine(line, productId, size, color)));
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    const product = getProductById(productId);
    if (!product) return;
    const next = Math.floor(quantity);
    if (next < 1) {
      setCart((current) => current.filter((line) => !sameLine(line, productId, size, color)));
      return;
    }
    const clamped = Math.min(next, product.stock);
    setCart((current) =>
      current.map((line) => (sameLine(line, productId, size, color) ? { ...line, quantity: clamped } : line)),
    );
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) =>
      current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId],
    );
  }, []);

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  const value = useMemo<Store>(
    () => ({
      cart,
      wishlist,
      hydrated,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleWishlist,
      isWishlisted,
      cartOpen,
      wishlistOpen,
      searchOpen,
      mobileOpen,
      quickViewSlug,
      openCart,
      closeCart: () => setCartOpen(false),
      openWishlist,
      closeWishlist: () => setWishlistOpen(false),
      openSearch,
      closeSearch: () => setSearchOpen(false),
      openMobile,
      closeMobile: () => setMobileOpen(false),
      openQuickView,
      closeQuickView: () => setQuickViewSlug(null),
      closeOverlays,
    }),
    [
      cart,
      wishlist,
      hydrated,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleWishlist,
      isWishlisted,
      cartOpen,
      wishlistOpen,
      searchOpen,
      mobileOpen,
      quickViewSlug,
      openCart,
      openWishlist,
      openSearch,
      openMobile,
      openQuickView,
      closeOverlays,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      <CloseOnNavigate />
      {children}
    </StoreContext.Provider>
  );
}

function CloseOnNavigate() {
  const pathname = usePathname();
  const { closeOverlays } = useStore();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    closeOverlays();
  }, [pathname, closeOverlays]);

  return null;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
