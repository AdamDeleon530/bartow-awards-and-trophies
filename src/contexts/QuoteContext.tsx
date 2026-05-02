"use client";

import React, { createContext, useContext, useReducer, useCallback } from "react";
import { Product, QuoteItem } from "@/lib/types";

interface QuoteState {
  items: QuoteItem[];
  isOpen: boolean;
}

type Action =
  | { type: "ADD_ITEM"; product: Product }
  | { type: "REMOVE_ITEM"; productId: string }
  | { type: "UPDATE_QTY"; productId: string; quantity: number }
  | { type: "UPDATE_NOTES"; productId: string; notes: string }
  | { type: "CLEAR" }
  | { type: "TOGGLE_CART"; open?: boolean };

function reducer(state: QuoteState, action: Action): QuoteState {
  switch (action.type) {
    case "ADD_ITEM": {
      const exists = state.items.find((i) => i.product.id === action.product.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
          isOpen: true,
        };
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, quantity: 1 }],
        isOpen: true,
      };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.product.id !== action.productId),
      };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId
            ? { ...i, quantity: Math.max(1, action.quantity) }
            : i
        ),
      };
    case "UPDATE_NOTES":
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId
            ? { ...i, notes: action.notes }
            : i
        ),
      };
    case "CLEAR":
      return { ...state, items: [] };
    case "TOGGLE_CART":
      return {
        ...state,
        isOpen: action.open !== undefined ? action.open : !state.isOpen,
      };
    default:
      return state;
  }
}

interface QuoteContextValue {
  items: QuoteItem[];
  isOpen: boolean;
  totalItems: number;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  updateNotes: (productId: string, notes: string) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  hasItem: (productId: string) => boolean;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], isOpen: false });

  const addItem = useCallback((product: Product) => dispatch({ type: "ADD_ITEM", product }), []);
  const removeItem = useCallback((productId: string) => dispatch({ type: "REMOVE_ITEM", productId }), []);
  const updateQty = useCallback((productId: string, quantity: number) => dispatch({ type: "UPDATE_QTY", productId, quantity }), []);
  const updateNotes = useCallback((productId: string, notes: string) => dispatch({ type: "UPDATE_NOTES", productId, notes }), []);
  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);
  const toggleCart = useCallback((open?: boolean) => dispatch({ type: "TOGGLE_CART", open }), []);
  const hasItem = useCallback((productId: string) => state.items.some((i) => i.product.id === productId), [state.items]);

  return (
    <QuoteContext.Provider
      value={{
        items: state.items,
        isOpen: state.isOpen,
        totalItems: state.items.reduce((sum, i) => sum + i.quantity, 0),
        addItem,
        removeItem,
        updateQty,
        updateNotes,
        clearCart,
        toggleCart,
        hasItem,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used within QuoteProvider");
  return ctx;
}
