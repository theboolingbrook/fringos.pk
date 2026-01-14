"use client"

import { ShoppingCart, Plus, Minus, Trash2, Send, X } from "lucide-react"
import { useCart } from "@/lib/cart-context"

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems, clearCart } = useCart()

  const totalPrice = getTotalPrice()
  const totalItems = getTotalItems()

  const handleWhatsAppOrder = () => {
    if (items.length === 0) {
      alert("Please add items to your order")
      return
    }

    let message = `New Order 🛒\n\n`

    items.forEach((cartItem) => {
      const itemTotal = cartItem.item.price * cartItem.quantity
      message += `• ${cartItem.item.name} x${cartItem.quantity} – Rs ${itemTotal}\n`
    })

    message += `\n*Total: Rs ${totalPrice}*`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/923254250057?text=${encodedMessage}`, "_blank")
    clearCart()
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-card border-l border-border z-50 shadow-lg flex flex-col overflow-hidden animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <ShoppingCart className="text-accent" size={24} />
            Order Summary
          </h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={48} className="text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((cartItem) => {
                const itemTotal = cartItem.item.price * cartItem.quantity
                return (
                  <div key={cartItem.item.id} className="bg-background rounded-lg p-4 border border-border">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground">{cartItem.item.name}</h3>
                        <p className="text-xs text-muted-foreground">Rs {cartItem.item.price} each</p>
                      </div>
                      <button
                        onClick={() => removeItem(cartItem.item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Quantity Controls & Total */}
                    <div className="flex items-center justify-between">
                      <span className="text-accent font-bold">Rs {itemTotal}</span>
                      <div className="flex items-center gap-1 bg-muted/50 rounded p-1">
                        <button
                          onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                          className="text-accent hover:text-primary transition-colors p-1"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-bold text-sm w-6 text-center">{cartItem.quantity}</span>
                        <button
                          onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                          className="text-accent hover:text-primary transition-colors p-1"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-4 bg-background">
            {/* Calculations */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>Rs {totalPrice}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                <span>Grand Total</span>
                <span className="text-accent">Rs {totalPrice}</span>
              </div>
            </div>

            <button
              onClick={handleWhatsAppOrder}
              className="w-full bg-primary hover:bg-red-700 text-primary-foreground py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Send size={18} /> Order Now ({totalItems})
            </button>
          </div>
        )}
      </div>
    </>
  )
}
