"use client";

import * as React from "react";

export type CartItem = {
  id: string;
  name: string;
  short: string;
  price: number;
  size: string;
  qty: number;
  image?: string;
};

export type UserProfile = {
  name: string;
  email: string;
};

type StoreContextValue = {
  items: CartItem[];
  wishlist: string[];
  user: UserProfile | null;
  cartCount: number;
  subtotal: number;
  cartOpen: boolean;
  searchOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addItem: (item: CartItem) => void;
  updateQty: (id: string, size: string, delta: number) => void;
  removeItem: (id: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  login: (user: UserProfile) => void;
  logout: () => void;
};

const StoreContext = React.createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "glory-boutique-store-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [wishlist, setWishlist] = React.useState<string[]>([]);
  const [user, setUser] = React.useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = React.useState(false);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          items?: CartItem[];
          wishlist?: string[];
          user?: UserProfile | null;
        };
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (parsed.user) setUser(parsed.user);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items, wishlist, user }),
      );
    } catch {
      // Ignore storage errors
    }
  }, [items, wishlist, user, hydrated]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const addItem = React.useCallback((incoming: CartItem) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (x) => x.id === incoming.id && x.size === incoming.size,
      );
      if (idx === -1) return [...prev, incoming];
      const next = [...prev];
      next[idx] = {
        ...next[idx],
        qty: Math.min(9, next[idx].qty + incoming.qty),
      };
      return next;
    });
  }, []);

  const updateQty = React.useCallback((id: string, size: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((x) =>
          x.id === id && x.size === size
            ? { ...x, qty: Math.min(9, x.qty + delta) }
            : x,
        )
        .filter((x) => x.qty > 0),
    );
  }, []);

  const removeItem = React.useCallback((id: string, size: string) => {
    setItems((prev) => prev.filter((x) => !(x.id === id && x.size === size)));
  }, []);

  const clearCart = React.useCallback(() => setItems([]), []);

  const toggleWishlist = React.useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const login = React.useCallback((profile: UserProfile) => setUser(profile), []);
  const logout = React.useCallback(() => setUser(null), []);

  const cartCount = React.useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );
  const subtotal = React.useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items],
  );

  const value: StoreContextValue = {
    items,
    wishlist,
    user,
    cartCount,
    subtotal,
    cartOpen,
    searchOpen,
    setCartOpen,
    setSearchOpen,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    toggleWishlist,
    login,
    logout,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside <StoreProvider>");
  }
  return ctx;
}
