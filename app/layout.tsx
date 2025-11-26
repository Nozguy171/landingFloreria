import type React from "react"
import type { Metadata } from "next"
// <CHANGE> Added Playfair Display for elegant serif typography and Inter for clean sans-serif
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  // <CHANGE> Updated metadata for florist landing page
  title: "FloraLuxe - Arreglos Florales Exclusivos | Entrega el Mismo Día",
  description:
    "Florería premium con diseños exclusivos y flores frescas. Entrega el mismo día, arreglos personalizados y atención por WhatsApp. Más de 2,000 clientes satisfechos.",
  keywords:
    "florería, flores, arreglos florales, ramos, entrega flores, flores a domicilio, flores premium, flores de lujo",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
