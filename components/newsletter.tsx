"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function Newsletter() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=fruit+pattern+texture)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
              <Mail className="w-8 h-8 text-primary" />
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
                Recibe Ofertas Exclusivas
              </h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Suscríbete a nuestro newsletter y obtén un 15% de descuento en tu primera compra
              </p>
            </div>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
              <Input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                Suscribirse
              </Button>
            </form>

            <p className="text-xs text-muted-foreground">
              Al suscribirte, aceptas recibir emails promocionales. Puedes cancelar en cualquier momento.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
