"use client"

import { useState } from "react"
import { ShoppingCart, Plus, Minus } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import type { MenuItem } from "@/lib/menu-data"

interface MenuItemCardProps {
  item: MenuItem
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem(item, quantity)
    setQuantity(1)
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-all hover:shadow-lg hover:shadow-primary/20 group">
      {/* Image */}
      <div className="relative h-40 bg-muted overflow-hidden">
        <div className="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
          🍔
        </div>
        {item.isNew && (
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-bold">
            NEW
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-foreground text-lg mb-1 line-clamp-2">{item.name}</h3>
        {item.description && <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{item.description}</p>}

        {/* Price */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-accent">Rs {item.price}</span>
          <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
            {item.category.split("&")[0].trim()}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between bg-muted/50 rounded-lg p-2 mb-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="text-accent hover:text-primary p-1 transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="font-bold text-foreground text-sm">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="text-accent hover:text-primary p-1 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full bg-primary hover:bg-red-700 text-primary-foreground py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingCart size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
