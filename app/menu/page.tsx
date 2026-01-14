"use client"

import MenuItemCard from "@/components/menu-item-card"
import CategoryFilter from "@/components/category-filter"
import { menuItems, categories } from "@/lib/menu-data"
import { useState } from "react"

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filteredItems = activeCategory ? menuItems.filter((item) => item.category === activeCategory) : menuItems

  return (
    <main className="bg-background">
      {/* Header */}
      <section className="bg-card border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-lg text-muted-foreground">
            Browse our delicious selection of pizzas, burgers, and more. Fresh ingredients, bold flavors.
          </p>
        </div>
      </section>

      {/* Menu */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* Menu Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No items found in this category</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
