import { MapPin, Clock, Users, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-orange-600 py-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">About Fringos</h1>
          <p className="text-lg text-white/90 max-w-2xl">The Mighty Munch - Your favorite fast food destination</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Fringos was born from a passion for great food and exceptional service. We set out to create a place
                where quality meets convenience, where every bite is a celebration of bold flavors.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Starting from a small kitchen with big dreams, we've grown into the most loved fast-food destination in
                Gujranwala. Our commitment to using fresh ingredients and maintaining the highest standards of hygiene
                has earned the trust of thousands of customers.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, Fringos is more than just a restaurant. It's a symbol of quality, taste, and reliability. We
                serve with pride, and you deserve nothing less.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-9xl">🍕</div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Users, label: "Happy Customers", value: "50K+" },
              { icon: Clock, label: "Hours of Service", value: "24/7" },
              { icon: Award, label: "Years in Business", value: "5+" },
              { icon: MapPin, label: "Delivery Radius", value: "Gujranwala" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-accent transition-colors"
              >
                <stat.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-card border-y border-border py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose Fringos?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Fresh Ingredients",
                description: "We use only the freshest ingredients sourced locally and internationally",
              },
              {
                title: "Bold Flavors",
                description: "Every dish is crafted with passion to deliver unforgettable taste",
              },
              {
                title: "Fast Delivery",
                description: "Hot, fresh food delivered to your door in minutes, 24/7",
              },
              {
                title: "Quality Service",
                description: "Professional team committed to exceeding your expectations",
              },
              {
                title: "Great Value",
                description: "Premium quality food at affordable prices with amazing deals",
              },
              {
                title: "Hygiene First",
                description: "Strict food safety and hygiene standards in every step",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Specialties</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: "🍔",
                title: "Legendary Burgers",
                description: "Juicy, flame-grilled burgers with premium meat and fresh toppings",
              },
              {
                emoji: "🍕",
                title: "Authentic Pizza",
                description: "Crispy crust, rich sauce, and toppings that'll make you crave for more",
              },
              {
                emoji: "🌮",
                title: "Tasty Shawarma",
                description: "Perfectly seasoned and wrapped shawarma with premium ingredients",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-lg p-8 text-center hover:border-accent transition-colors"
              >
                <div className="text-6xl mb-4">{item.emoji}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary to-orange-600 py-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Experience the Mighty Munch</h2>
          <p className="text-lg text-white/90 mb-8">
            Join thousands of satisfied customers enjoying delicious food at Fringos
          </p>
          <a
            href="https://wa.me/923254250057"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors"
          >
            Order Now via WhatsApp
          </a>
        </div>
      </section>
    </main>
  )
}
