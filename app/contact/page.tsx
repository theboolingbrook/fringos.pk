"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Phone, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // For now, just show success message
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
  }

  return (
    <main className="bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-orange-600 py-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-white/90">We'd love to hear from you. Reach out anytime!</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Location */}
            <div className="bg-card border border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
              <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Our Location</h3>
              <p className="text-muted-foreground mb-4">
                Mumtaz Market
                <br />
                Near Capri Cinema
                <br />
                G.T Road, Gujranwala
              </p>
              <a
                href="https://maps.google.com/?q=Mumtaz+Market+Gujranwala"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-primary font-semibold text-sm"
              >
                View on Map →
              </a>
            </div>

            {/* Phone */}
            <div className="bg-card border border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
              <Phone className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-muted-foreground mb-4">
                <a href="tel:0553250057" className="hover:text-accent transition-colors">
                  055-3250057
                </a>
                <br />
                <a href="tel:03217422182" className="hover:text-accent transition-colors">
                  0321-7422182
                </a>
              </p>
              <p className="text-sm text-muted-foreground">Available 24/7</p>
            </div>

            {/* Hours */}
            <div className="bg-card border border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
              <Clock className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Hours</h3>
              <p className="text-muted-foreground mb-2">
                Open <span className="text-accent font-bold">24 Hours</span>
              </p>
              <p className="text-sm text-muted-foreground">
                12:00 PM - 02:00 AM
                <br />
                Every Day
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="0300-1234567"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What is this about?"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Your message..."
                  className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-red-700 text-primary-foreground py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Send size={20} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section (if you want to add an actual map) */}
      <section className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Visit Us</h2>
          <p className="text-muted-foreground mb-8">
            We're located in the heart of Gujranwala, easily accessible from all parts of the city
          </p>
          <div className="bg-muted rounded-lg p-8 h-96 flex items-center justify-center">
            <a
              href="https://maps.google.com/?q=Mumtaz+Market+Gujranwala"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-red-700 text-primary-foreground px-6 py-3 rounded-lg font-bold transition-colors"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Quick Order CTA */}
      <section className="bg-gradient-to-r from-primary to-orange-600 py-12 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-lg text-white/90 mb-6">Place your order now and enjoy delicious food</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/order"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Order Online
            </a>
            <a
              href="https://wa.me/923254250057"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              WhatsApp Order
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
