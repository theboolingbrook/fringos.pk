import { create } from "zustand"
import type { MenuItem } from "./menu-data"

export interface CartItem {
  item: MenuItem
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addItem: (item: MenuItem, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalItems: () => number
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],

  addItem: (item: MenuItem, quantity = 1) => {
    set((state) => {
      const existing = state.items.find((ci) => ci.item.id === item.id)
      if (existing) {
        return {
          items: state.items.map((ci) => (ci.item.id === item.id ? { ...ci, quantity: ci.quantity + quantity } : ci)),
        }
      }
      return { items: [...state.items, { item, quantity }] }
    })
  },

  removeItem: (itemId: string) => {
    set((state) => ({
      items: state.items.filter((ci) => ci.item.id !== itemId),
    }))
  },

  updateQuantity: (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(itemId)
    } else {
      set((state) => ({
        items: state.items.map((ci) => (ci.item.id === itemId ? { ...ci, quantity } : ci)),
      }))
    }
  },

  clearCart: () => {
    set({ items: [] })
  },

  getTotalPrice: () => {
    return get().items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0)
  },

  getTotalItems: () => {
    return get().items.reduce((sum, ci) => sum + ci.quantity, 0)
  },
}))
