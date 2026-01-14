import Link from "next/link"
import { MapPin, Clock, Instagram, Facebook } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-accent font-bold text-lg mb-4">Fringos</h3>
            <p className="text-muted-foreground text-sm">
              The Mighty Munch - Serving delicious pizza, burgers, and more. Quality food, fast delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/menu" className="text-muted-foreground hover:text-accent transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/deals" className="text-muted-foreground hover:text-accent transition-colors">
                  Deals
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-foreground font-semibold mb-4 flex items-center gap-2">
              <Clock size={18} className="text-accent" /> Hours
            </h4>
            <p className="text-muted-foreground text-sm">
              Open 24 Hours <br /> 12:00 PM - 02:00 AM
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-semibold mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-accent" /> Location
            </h4>
            <p className="text-muted-foreground text-sm mb-3">Mumtaz Market, Near Capri Cinema, G.T Road, Gujranwala</p>
            <div className="flex gap-2 text-sm text-muted-foreground">
              <span>055-3250057</span>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-border pt-8 flex justify-between items-center flex-wrap gap-4">
          <p className="text-muted-foreground text-sm">&copy; 2026 Fringos. All rights reserved.</p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-primary transition-colors"
              title="Follow us on Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-primary transition-colors"
              title="Follow us on Facebook"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
