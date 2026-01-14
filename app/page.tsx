"use client"

import Link from "next/link"
import { ArrowRight, Clock, Truck, Award, Zap, Star } from "lucide-react"

export default function Home() {
  return (
    <main className="bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-card to-background pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-block mb-4">
                <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-semibold">
                  🔥 24/7 Delivery
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
                The Mighty <span className="text-accent">Munch</span> Awaits
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-balance">
                Experience the best pizza, burgers, and fast food in Gujranwala. Fresh ingredients, bold flavors,
                delivered hot to your door.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/order"
                  className="bg-primary hover:bg-red-700 text-primary-foreground px-8 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:gap-3 hover:shadow-lg hover:shadow-primary/50"
                >
                  Order Now <ArrowRight size={20} />
                </Link>
                <Link
                  href="/menu"
                  className="border-2 border-accent text-accent hover:bg-accent/10 px-8 py-3 rounded-lg font-bold transition-colors"
                >
                  View Menu
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-96 md:h-full flex items-center justify-center animate-fade-in">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
              <div className="relative text-center">
                <div className="text-8xl animate-bounce">🍔</div>
                <p className="text-accent font-bold text-xl mt-4">Pizza & Burgers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-balance">Why Choose Fringos?</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            We're committed to delivering the best food experience with quality ingredients and exceptional service.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: Truck,
                title: "Fast Delivery",
                description: "Hot food delivered quickly to your doorstep, 24/7",
              },
              {
                icon: Award,
                title: "Quality Food",
                description: "Fresh ingredients and authentic recipes",
              },
              {
                icon: Zap,
                title: "Best Deals",
                description: "Amazing combos and offers every day",
              },
              {
                icon: Clock,
                title: "Open 24/7",
                description: "Always ready to serve you anytime",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-background border border-border rounded-xl p-6 hover:border-accent transition-all hover:shadow-lg hover:shadow-primary/20 group"
              >
                <feature.icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-balance">What Our Customers Say</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Join thousands of satisfied customers who love Fringos
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Ahmed Khan",
                text: "The best burgers in town! Always fresh and delicious. Delivery is super fast!",
                rating: 5,
              },
              {
                name: "Fatima Ali",
                text: "Love the pizza here. Amazing deals and the service is excellent. Highly recommend!",
                rating: 5,
              },
              {
                name: "Hassan Malik",
                text: "Open 24/7 is a game changer. Food quality is consistent. Will order again!",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating)
                    .fill(0)
                    .map((_, j) => (
                      <Star key={j} size={18} className="fill-accent text-accent" />
                    ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold text-accent">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-orange-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Hungry? Let's Feed You!</h2>
          <p className="text-lg text-white/90 mb-8">
            Browse our full menu and place your order right now. Fresh, delicious, and delivered fast.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/order"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-all hover:shadow-lg"
            >
              Place Order
            </Link>
            <a
              href="https://wa.me/923254250057"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-bold transition-all"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
