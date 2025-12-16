"use client"

import { ShoppingCart, Search, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm" />
            <span className="text-xl font-serif font-semibold tracking-tight">TechLux</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
              Produk
            </a>
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
              Kategori
            </a>
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
              Tentang
            </a>
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
              Kontak
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
                Produk
              </a>
              <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
                Kategori
              </a>
              <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
                Tentang
              </a>
              <a href="#" className="text-sm font-medium hover:text-accent transition-colors">
                Kontak
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
