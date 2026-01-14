export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  description?: string
  image?: string
  isNew?: boolean
}

export interface Deal {
  id: string
  name: string
  items: string[]
  price: number
  description: string
  image?: string
}

export const menuItems: MenuItem[] = [
  // Starters
  { id: "fr-1", name: "French Fries", price: 200, category: "Starters", description: "Crispy golden fries" },
  { id: "fr-2", name: "Garlic Fries", price: 280, category: "Starters", description: "Fries with garlic seasoning" },
  { id: "fr-3", name: "Loaded Fries", price: 550, category: "Starters", description: "Fries loaded with toppings" },
  {
    id: "fr-4",
    name: "Special Cheese Fries",
    price: 650,
    category: "Starters",
    description: "Fries with melted cheese",
  },
  { id: "fr-5", name: "Hot Wings", price: 300, category: "Starters", description: "Spicy chicken wings" },
  { id: "fr-6", name: "Hot Shots", price: 280, category: "Starters", description: "Hot and crispy bites" },
  { id: "fr-7", name: "Nuggets", price: 280, category: "Starters", description: "Golden chicken nuggets" },
  { id: "fr-8", name: "Peri Peri", price: 600, category: "Starters", description: "Spicy peri peri chicken" },
  { id: "fr-9", name: "Honey Wings", price: 600, category: "Starters", description: "Sweet honey glazed wings" },

  // Burgers
  { id: "bg-1", name: "Crispy Burger", price: 299, category: "Burgers", description: "Classic crispy burger" },
  { id: "bg-2", name: "Chicken Burger", price: 299, category: "Burgers", description: "Tender chicken burger" },
  { id: "bg-3", name: "Zinger Burger", price: 399, category: "Burgers", description: "Spicy zinger chicken burger" },
  {
    id: "bg-4",
    name: "Zinger Cheese Burger",
    price: 480,
    category: "Burgers",
    description: "Zinger with melted cheese",
  },
  { id: "bg-5", name: "Grill Cheese Burger", price: 460, category: "Burgers", description: "Grilled cheese burger" },
  { id: "bg-6", name: "Fillet King Burger", price: 620, category: "Burgers", description: "Premium fillet burger" },
  {
    id: "bg-7",
    name: "Double Decker Burger",
    price: 580,
    category: "Burgers",
    description: "Two layers of burger goodness",
  },
  { id: "bg-8", name: "American Delight", price: 680, category: "Burgers", description: "American style burger" },
  { id: "bg-9", name: "Grand King Burger", price: 640, category: "Burgers", description: "King size burger" },
  { id: "bg-10", name: "Garden Burger", price: 450, category: "Burgers", description: "Veggie burger" },

  // Pizza
  {
    id: "pz-1",
    name: "Chicken Cheese Stuffed Pizza",
    price: 1100,
    category: "Pizza",
    description: "Stuffed with chicken and cheese",
  },
  { id: "pz-2", name: "Crown Crust Pizza", price: 1100, category: "Pizza", description: "Premium crown crust pizza" },
  { id: "pz-3", name: "Kebab Crust Pizza", price: 1100, category: "Pizza", description: "Kebab flavored crust" },
  { id: "pz-4", name: "Lazania Pizza", price: 1100, category: "Pizza", description: "Lazania flavored pizza" },
  {
    id: "pz-5",
    name: "Chicken Creamy Tikka Pizza",
    price: 900,
    category: "Pizza",
    description: "Creamy tikka chicken",
  },
  { id: "pz-6", name: "Fringos Special Pizza", price: 900, category: "Pizza", description: "House special pizza" },
  { id: "pz-7", name: "Malai Boti Pizza", price: 900, category: "Pizza", description: "Creamy boti pizza" },
  { id: "pz-8", name: "Mughlai Pizza", price: 900, category: "Pizza", description: "Mughlai style pizza" },
  { id: "pz-9", name: "Super Supreme Pizza", price: 900, category: "Pizza", description: "Supreme loaded pizza" },
  {
    id: "pz-10",
    name: "Mexican Chicken Fajita Pizza",
    price: 1450,
    category: "Pizza",
    description: "Mexican fajita style",
  },
  {
    id: "pz-11",
    name: "Special Chicken Tikka Pizza",
    price: 1450,
    category: "Pizza",
    description: "Special tikka chicken",
  },
  { id: "pz-12", name: "Chicken BBQ Pizza", price: 1450, category: "Pizza", description: "BBQ chicken pizza" },
  { id: "pz-13", name: "Cheese Lover Pizza", price: 1450, category: "Pizza", description: "Loaded with cheese" },
  { id: "pz-14", name: "Vegetable Pizza", price: 1450, category: "Pizza", description: "Fresh vegetables" },

  // Wraps
  { id: "wp-1", name: "BBQ Cheese Wrap", price: 520, category: "Wraps", description: "BBQ sauce with cheese" },
  { id: "wp-2", name: "Grill Cheese Wrap", price: 520, category: "Wraps", description: "Grilled cheese wrap" },
  { id: "wp-3", name: "Fried Wrap", price: 550, category: "Wraps", description: "Crispy fried wrap" },

  // Shawarma & Rolls
  {
    id: "sw-1",
    name: "Chicken Shawarma",
    price: 260,
    category: "Shawarma & Rolls",
    description: "Classic chicken shawarma",
  },
  {
    id: "sw-2",
    name: "Chicken Cheese Shawarma",
    price: 300,
    category: "Shawarma & Rolls",
    description: "With melted cheese",
  },
  {
    id: "sw-3",
    name: "Chicken Paratha Roll",
    price: 300,
    category: "Shawarma & Rolls",
    description: "Crispy paratha roll",
  },
  {
    id: "sw-4",
    name: "Zinger Shawarma",
    price: 360,
    category: "Shawarma & Rolls",
    description: "Spicy zinger shawarma",
  },
  {
    id: "sw-5",
    name: "Zinger Paratha Roll",
    price: 380,
    category: "Shawarma & Rolls",
    description: "Zinger paratha roll",
  },
  {
    id: "sw-6",
    name: "Chicken Platter Shawarma",
    price: 500,
    category: "Shawarma & Rolls",
    description: "Full platter shawarma",
  },

  // Pasta
  { id: "ps-1", name: "Chicken Alfredo Pasta", price: 550, category: "Pasta", description: "Classic alfredo sauce" },
  { id: "ps-2", name: "Chicken Creamy Pasta", price: 600, category: "Pasta", description: "Creamy chicken pasta" },
  { id: "ps-3", name: "Chicken Lazania Pasta", price: 650, category: "Pasta", description: "Lazania style pasta" },

  // Sandwiches
  {
    id: "sd-1",
    name: "House & Club Sandwich",
    price: 500,
    category: "Sandwiches",
    description: "Classic club sandwich",
  },
  { id: "sd-2", name: "Panini Sandwich", price: 500, category: "Sandwiches", description: "Pressed panini sandwich" },
  { id: "sd-3", name: "Peri Peri Sandwich", price: 550, category: "Sandwiches", description: "Spicy peri peri" },
  {
    id: "sd-4",
    name: "Chicken Grill Sandwich",
    price: 550,
    category: "Sandwiches",
    description: "Grilled chicken sandwich",
  },

  // Newly Launched
  {
    id: "nl-1",
    name: "Finger Fish",
    price: 1500,
    category: "Newly Launched",
    description: "Crispy finger fish half order",
    isNew: true,
  },
  {
    id: "nl-2",
    name: "Fish Burger",
    price: 650,
    category: "Newly Launched",
    description: "Crispy fish burger",
    isNew: true,
  },
  { id: "nl-3", name: "Fish Wrap", price: 650, category: "Newly Launched", description: "Fish in a wrap", isNew: true },
]

export const deals: Deal[] = [
  {
    id: "d-1",
    name: "DUO DEAL",
    items: ["1 Loaded Fries", "1 Sandwich", "1 Half Ltr Drink"],
    price: 1050,
    description: "Perfect for two",
  },
  {
    id: "d-2",
    name: "DEAL 02",
    items: ["2 Zinger Burger", "1 Half Ltr Drink"],
    price: 800,
    description: "Double zinger combo",
  },
  {
    id: "d-3",
    name: "DEAL 03",
    items: ["4 Zinger Burger", "1.5 Ltr Drink"],
    price: 1600,
    description: "Family zinger special",
  },
  {
    id: "d-4",
    name: "DEAL 04",
    items: ["1 Fillet Burger", "1 Small Creamy Pizza", "1 Half Ltr Drink"],
    price: 1100,
    description: "Premium combo",
  },
  {
    id: "d-5",
    name: "DEAL 05",
    items: ["2 Fillet Burger", "1 Half Ltr Drink"],
    price: 1200,
    description: "Double fillet special",
  },
  {
    id: "d-6",
    name: "DEAL 06",
    items: ["1 Large Pizza", "10 Hot Wings", "1.5 Ltr Drink"],
    price: 2000,
    description: "Party combo",
  },
  {
    id: "d-7",
    name: "FRIO DEAL",
    items: ["3 Crispy Burger", "1 Large Pizza", "1.5 Ltr Drink"],
    price: 2150,
    description: "Ultimate combo",
  },
  {
    id: "d-8",
    name: "FAMILY DEAL",
    items: ["2 Medium Pizza", "2 Paty Burger", "10 Hot Wings", "1 Large Fries", "1 Ltr Drink"],
    price: 2950,
    description: "Family feast",
  },
  {
    id: "d-9",
    name: "BIRTHDAY DEAL",
    items: ["2 Large Pizza", "8 Crispy Burger", "10 Nuggets", "1 Pound Cake", "1 Large Fries", "1.5 Ltr Drink"],
    price: 6800,
    description: "Birthday celebration",
  },
]

export const categories = [
  "Starters",
  "Burgers",
  "Pizza",
  "Wraps",
  "Shawarma & Rolls",
  "Pasta",
  "Sandwiches",
  "Newly Launched",
]
