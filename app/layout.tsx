import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import IntroAnimation from "@/components/IntroAnimation"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Grain d'Espoir - Association bénévole Essonne",
  description:
    "Association bénévole œuvrant dans l'Essonne pour la santé, famille, culture, technologie, musique et environnement. Apprenez d'hier, Vivez aujourd'hui, espérez pour demain.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <IntroAnimation />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
