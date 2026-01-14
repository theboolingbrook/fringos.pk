"use client"

import { deals } from "@/lib/menu-data"
import { useCart } from "@/lib/cart-context"
import { ArrowRight, Gift } from "lucide-react"

export default function DealsPage() {
  const { addItem } = useCart()

  const handleAddDeal = (deal: any) => {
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

  return (
    <main className="bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-orange-600 py-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Gift size={32} className="text-accent" />
            <h1 className="text-4xl md:text-5xl font-bold">Amazing Deals & Offers</h1>
          </div>
          <p className="text-lg text-white/90 max-w-2xl">
            Satisfy your hunger with our incredible deals. Best combinations at unbeatable prices.
          </p>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="bg-card border-b border-border py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground mb-2">24 HOUR DEAL</p>
          <h2 className="text-3xl md:text-4xl font-bold text-accent mb-2">BEST PIZZA DEALS IN TOWN</h2>
          <p className="text-foreground text-lg">Open 12:00 PM to 02:00 AM</p>
        </div>
      </section>

      {/* Deals Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {deals.map((deal, index) => (
              <div
                key={deal.id}
                className={`rounded-lg overflow-hidden border-2 transition-all hover:shadow-lg hover:shadow-primary/30 ${
                  index < 2 ? "border-primary bg-primary/5 md:col-span-1" : "border-border bg-card"
                }`}
              >
                <div className="p-6">
                  {/* Icon */}
                  <div className="text-6xl mb-4">🎉</div>

                  {/* Deal Info */}
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 text-accent">{deal.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{deal.description}</p>

                  {/* Items */}
                  <div className="bg-background/50 rounded-lg p-4 mb-4 space-y-2">
                    {deal.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <span className="text-accent">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl font-bold text-primary">Rs {deal.price}</span>
                    <span className="text-muted-foreground text-sm">Total</span>
                  </div>

                  {/* CTA - CHANGE: Updated to add deal to cart instead of redirecting to order page */}
                  <button
                    onClick={() => handleAddDeal(deal)}
                    className="w-full bg-primary hover:bg-red-700 text-primary-foreground py-3 rounded-lg font-bold text-center transition-colors flex items-center justify-center gap-2"
                  >
                    Add to Cart <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* How to Order Section */}
          <div className="bg-card border border-border rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8">Quick Order Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Browse Deals", desc: "Explore our amazing offers" },
                { step: "2", title: "Select Deal", desc: "Choose your favorite combo" },
                { step: "3", title: "Review Cart", desc: "Check items & quantity" },
                { step: "4", title: "Order via WhatsApp", desc: "Easy confirmation & delivery" },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Order?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#order-now"
              className="bg-primary hover:bg-red-700 text-primary-foreground px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Order Now
            </a>
            <a
              href="https://wa.me/923254250057"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-yellow-400 text-accent-foreground px-8 py-3 rounded-lg font-bold transition-colors"
            >
              WhatsApp Order
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
