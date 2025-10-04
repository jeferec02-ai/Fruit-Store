"use client"

import { ShoppingCart, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [cartCount] = useState(0)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button className="lg:hidden text-foreground">
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-12">
            <h1 className="text-2xl font-serif font-bold text-foreground tracking-tight">
              Fruta<span className="text-primary">Fresca</span>
            </h1>

            <nav className="hidden lg:flex items-center gap-8">
              <a href="#productos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Productos
              </a>
              <a href="#categorias" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Categorías
              </a>
              <a href="#ofertas" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Ofertas
              </a>
              <a href="#contacto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contacto
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-foreground hover:text-primary">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative text-foreground hover:text-primary">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
