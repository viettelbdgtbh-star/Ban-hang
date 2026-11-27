"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/**
 * Giỏ hàng & danh sách báo giá phía trình duyệt.
 * Lưu localStorage để không mất khi tải lại trang (bọc try/catch:
 * trình duyệt chặn lưu trữ thì vẫn chạy bình thường trong phiên).
 * Dữ liệu chỉ được LƯU THẬT khi gửi lên máy chủ qua /api/quotes, /api/orders.
 */
export type CartLine = { productId: string; quantity: number };
export type QuoteLine = { key: string; productId?: string; name: string; quantity: number; unit: string };

type Ctx = {
  ready: boolean;
  cart: CartLine[];
  quote: QuoteLine[];
  addToCart: (productId: string, qty?: number) => void;
  setCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  addToQuote: (line: Omit<QuoteLine, "key">) => void;
  updateQuote: (key: string, patch: Partial<QuoteLine>) => void;
  removeFromQuote: (key: string) => void;
  clearQuote: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
};

const StoreCtx = createContext<Ctx | null>(null);
const K_CART = "ap_cart_v1";
const K_QUOTE = "ap_quote_v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, v: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* bỏ qua: chế độ riêng tư / bị chặn */
  }
}
const uid = () => Math.random().toString(36).slice(2, 10);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [quote, setQuote] = useState<QuoteLine[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setCart(load(K_CART, []));
    setQuote(load(K_QUOTE, []));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) save(K_CART, cart); }, [cart, ready]);
  useEffect(() => { if (ready) save(K_QUOTE, quote); }, [quote, ready]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2600);
  }, []);

  const value = useMemo<Ctx>(() => ({
    ready, cart, quote, toast, showToast,
    addToCart: (productId, qty = 1) =>
      setCart((c) => {
        const ex = c.find((l) => l.productId === productId);
        return ex ? c.map((l) => (l.productId === productId ? { ...l, quantity: l.quantity + qty } : l)) : [...c, { productId, quantity: qty }];
      }),
    setCartQty: (productId, qty) => setCart((c) => c.map((l) => (l.productId === productId ? { ...l, quantity: Math.max(1, qty) } : l))),
    removeFromCart: (productId) => setCart((c) => c.filter((l) => l.productId !== productId)),
    clearCart: () => { save(K_CART, []); setCart([]); },
    addToQuote: (line) =>
      setQuote((q) => {
        const ex = line.productId ? q.find((l) => l.productId === line.productId) : undefined;
        return ex ? q.map((l) => (l.key === ex.key ? { ...l, quantity: l.quantity + line.quantity } : l)) : [...q, { ...line, key: uid() }];
      }),
    updateQuote: (key, patch) => setQuote((q) => q.map((l) => (l.key === key ? { ...l, ...patch } : l))),
    removeFromQuote: (key) => setQuote((q) => q.filter((l) => l.key !== key)),
    clearQuote: () => { save(K_QUOTE, []); setQuote([]); },
  }), [ready, cart, quote, toast, showToast]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore must be used within StoreProvider");
  return c;
}

export function Toast() {
  const { toast } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
      {toast && <div className="pointer-events-auto rounded-md bg-ink px-4 py-3 text-sm font-medium text-white shadow-card">{toast}</div>}
    </div>
  );
}
