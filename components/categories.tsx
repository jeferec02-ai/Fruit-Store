"use client"

import { Apple, Cherry, Citrus, Grape } from "lucide-react"

const categories = [
  {
    name: "Frutas Tropicales",
    icon: Apple,
    count: 24,
    image: "/tropical-fruits-collection.jpg",
  },
  {
    name: "Berries",
    icon: Cherry,
    count: 18,
    image: "/mixed-berries-collection.jpg",
  },
  {
    name: "Cítricos",
    icon: Citrus,
    count: 15,
    image: "/citrus-fruits-collection.png",
  },
  {
    name: "Frutas Exóticas",
    icon: Grape,
    count: 12,
    image: "/exotic-fruits-collection.jpg",
  },
]

export function Categories() {
  return (
    <section id="categorias" className="py-24 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 space-y-4" style={{ animation: "fadeInUp 0.8s ease-out" }}>
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Categorías</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Explora Nuestra Variedad
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={category.name}
                className="group relative overflow-hidden rounded-xl cursor-pointer"
                style={{
                  animation: `slideInLeft 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
                    <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count} productos</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
