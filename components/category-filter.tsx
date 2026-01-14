"use client"

interface CategoryFilterProps {
  categories: string[]
  activeCategory: string | null
  onCategoryChange: (category: string | null) => void
}

export default function CategoryFilter({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <button
        onClick={() => onCategoryChange(null)}
        className={`px-4 py-2 rounded-full font-semibold transition-all ${
          activeCategory === null
            ? "bg-primary text-primary-foreground"
            : "bg-card border border-border text-foreground hover:border-accent"
        }`}
      >
        All Items
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${
            activeCategory === category
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border text-foreground hover:border-accent"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
