"use client";

import { createContext, useCallback, useContext, useState } from "react";

type OrderContextValue = {
  selectedItems: string[];
  toggleItem: (name: string) => void;
  removeItem: (name: string) => void;
  clearItems: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const toggleItem = useCallback((name: string) => {
    setSelectedItems((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  }, []);

  const removeItem = useCallback((name: string) => {
    setSelectedItems((prev) => prev.filter((item) => item !== name));
  }, []);

  const clearItems = useCallback(() => {
    setSelectedItems([]);
  }, []);

  return (
    <OrderContext.Provider value={{ selectedItems, toggleItem, removeItem, clearItems }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrderSelection() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrderSelection deve ser usado dentro de OrderProvider");
  }
  return ctx;
}
