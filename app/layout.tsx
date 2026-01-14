import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import FloatingWhatsApp from "@/components/floating-whatsapp"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Fringos - The Mighty Munch | Pizza & Burgers",
  description: "Experience the best pizza, burgers, and more at Fringos. Quality food, fast delivery. Order now!",
  keywords: "pizza, burgers, food delivery, Pakistani restaurant, fast food, Gujranwala",
  openGraph: {
    title: "Fringos - The Mighty Munch",
    description: "Best pizza, burgers, and fast food in Gujranwala",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        <Navbar />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  )
}
