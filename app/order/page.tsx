"use client"

import { useState } from "react"
import { ShoppingCart, Plus, Minus, Trash2, Send } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { menuItems, deals } from "@/lib/menu-data"
import type { MenuItem } from "@/lib/menu-data"

interface Deal {
  id: string
  name: string
  items: string[]
  price: number
  description: string
}

export default function OrderPage() {
  const { items: cartItems, addItem, removeItem, updateQuantity, getTotalPrice, getTotalItems, clearCart } = useCart()
  const [expandedDealId, setExpandedDealId] = useState<string | null>(null)

  const totalPrice = getTotalPrice()
  const totalItems = getTotalItems()

  const handleAddMenuItem = (item: MenuItem) => {
    addItem(item, 1)
  }

  const handleAddDeal = (deal: Deal) => {
    addItem(
      {
        id: deal.id,
        name: deal.name,
        price: deal.price,
        category: "Deals",
        description: deal.items.join(" + "),
      },
      1,
    )
  }

  const handleWhatsAppOrder = () => {
    if (cartItems.length === 0) {
      alert("Please add items to your order")
      return
    }

    let message = `New Order 🛒\n\n`

    cartItems.forEach((cartItem) => {
      const itemTotal = cartItem.item.price * cartItem.quantity
      message += `• ${cartItem.item.name} x${cartItem.quantity} – Rs ${itemTotal}\n`
    })

    message += `\n*Total: Rs ${totalPrice}*`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/923254250057?text=${encodedMessage}`, "_blank")
    clearCart()
  }

  const categories = [
    "Starters",
    "Burgers",
    "Pizza",
    "Wraps",
    "Shawarma & Rolls",
    "Pasta",
    "Sandwiches",
    "Newly Launched",
  ]

  return (
    <main className="bg-background min-h-screen pb-24 md:pb-8">
      {/* Header */}
      <section className="bg-card border-b border-border py-8 px-4 sm:px-6 lg:px-8 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Order Now</h1>
            <p className="text-muted-foreground">Select your items and place your order</p>
          </div>
          {totalItems > 0 && (
            <div className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg">
              <ShoppingCart size={20} />
              <span className="font-bold">
                {totalItems} items - Rs {totalPrice}
              </span>
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2">
            {/* Menu Items by Category */}
            {categories.map((category) => {
              const categoryItems = menuItems.filter((item) => item.category === category)
              if (categoryItems.length === 0) return null

              return (
                <div key={category} className="mb-10">
                  <h2 className="text-2xl font-bold text-accent mb-4 pb-2 border-b border-border">{category}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {categoryItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-card border border-border rounded-lg p-4 hover:border-accent hover:shadow-md transition-all"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <h3 className="font-bold text-foreground">{item.name}</h3>
                            {item.description && (
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
                            )}
                          </div>
                          {item.isNew && (
                            <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full ml-2">
                              NEW
                            </span>
                          )}
                        </div>
                        <div className="flex justify-between items-center mt-4">
                          <span className="text-lg font-bold text-accent">Rs {item.price}</span>
                          <button
                            onClick={() => handleAddMenuItem(item)}
                            className="bg-primary hover:bg-red-700 text-primary-foreground px-3 py-2 rounded text-sm font-semibold transition-colors"
                          >
                            Add +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

            {/* Deals Section */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-accent mb-4 pb-2 border-b border-border">Special Deals</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {deals.map((deal) => (
                  <div
                    key={deal.id}
                    className="bg-primary/10 border-2 border-primary rounded-lg p-4 hover:shadow-lg hover:shadow-primary/30 transition-all cursor-pointer"
                    onClick={() => setExpandedDealId(expandedDealId === deal.id ? null : deal.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg text-primary">{deal.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{deal.description}</p>
                      </div>
                    </div>

                    {expandedDealId === deal.id && (
                      <div className="mt-3 pt-3 border-t border-primary/20 text-xs text-muted-foreground space-y-1">
                        {deal.items.map((item, idx) => (
                          <div key={idx}>• {item}</div>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-between items-center mt-4">
                      <span className="text-2xl font-bold text-primary">Rs {deal.price}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAddDeal(deal)
                        }}
                        className="bg-primary hover:bg-red-700 text-primary-foreground px-3 py-2 rounded text-sm font-semibold transition-colors"
                      >
                        Add +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cart Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-32 max-h-96 flex flex-col">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <ShoppingCart className="text-accent" /> Cart
              </h2>

              {cartItems.length === 0 ? (
                <div className="text-center py-8 flex-1 flex flex-col items-center justify-center">
                  <ShoppingCart size={48} className="text-muted-foreground mb-4 opacity-50" />
                  <p className="text-muted-foreground">Your cart is empty</p>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="space-y-3 mb-6 overflow-y-auto flex-1">
                    {cartItems.map((cartItem) => (
                      <div key={cartItem.item.id} className="bg-background rounded-lg p-3 border border-border">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm text-foreground">{cartItem.item.name}</h4>
                            <p className="text-xs text-accent font-bold">Rs {cartItem.item.price} each</p>
                          </div>
                          <button
                            onClick={() => removeItem(cartItem.item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors p-1 flex-shrink-0"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-accent">
                            Rs {cartItem.item.price * cartItem.quantity}
                          </span>
                          <div className="flex items-center gap-1 bg-muted/50 rounded px-2 py-1">
                            <button
                              onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                              className="text-accent hover:text-primary transition-colors p-0.5"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-xs font-bold w-5 text-center">{cartItem.quantity}</span>
                            <button
                              onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                              className="text-accent hover:text-primary transition-colors p-0.5"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="border-t border-border pt-4 mb-6">
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="font-semibold">Rs {totalPrice}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                      <span>Total:</span>
                      <span className="text-accent">Rs {totalPrice}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleWhatsAppOrder}
                    className="w-full bg-primary hover:bg-red-700 text-primary-foreground py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send size={18} /> Order Now
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
