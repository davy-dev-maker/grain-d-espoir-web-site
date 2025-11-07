"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Heart } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-green-500" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Grain d'Espoir</h1>
              <p className="text-xs text-gray-600 italic">Essonne & villes voisines</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-sky-600 transition-colors">
              Accueil
            </Link>
            <Link href="/#services" className="text-gray-700 hover:text-sky-600 transition-colors">
              Nos Actions
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-sky-600 transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-sky-600 transition-colors">
              Contact
            </Link>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-gray-800">
              <Link href="/contact">Nous rejoindre</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-sky-600 transition-colors py-2" onClick={toggleMenu}>
                Accueil
              </Link>
              <Link
                href="/#services"
                className="text-gray-700 hover:text-sky-600 transition-colors py-2"
                onClick={toggleMenu}
              >
                Nos Actions
              </Link>
              <Link
                href="/blog"
                className="text-gray-700 hover:text-sky-600 transition-colors py-2"
                onClick={toggleMenu}
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-sky-600 transition-colors py-2"
                onClick={toggleMenu}
              >
                Contact
              </Link>
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-gray-800 w-fit">
                <Link href="/contact" onClick={toggleMenu}>
                  Nous rejoindre
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
