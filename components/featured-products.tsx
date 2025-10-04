"use client"

import { ProductCard } from "@/components/product-card"

const products = [
  {
    id: 1,
    name: "Mango Tropical",
    price: 4.99,
    image: "/fresh-ripe-mango-fruit.jpg",
    category: "Tropical",
    badge: "Nuevo",
  },
  {
    id: 2,
    name: "Fresas Orgánicas",
    price: 6.99,
    image: "/images/strawberries.png",
    category: "Berries",
    badge: "Popular",
  },
  {
    id: 3,
    name: "Aguacate Hass",
    price: 3.99,
    image: "/fresh-hass-avocado.jpg",
    category: "Tropical",
  },
  {
    id: 4,
    name: "Arándanos Azules",
    price: 8.99,
    image: "/fresh-blueberries.png",
    category: "Berries",
    badge: "Oferta",
  },
  {
    id: 5,
    name: "Piña Golden",
    price: 5.99,
    image: "/fresh-golden-pineapple.jpg",
    category: "Tropical",
  },
  {
    id: 6,
    name: "Kiwi Verde",
    price: 4.49,
    image: "/fresh-green-kiwi-fruit.jpg",
    category: "Exóticas",
  },
  {
    id: 7,
    name: "Papaya Roja",
    price: 7.99,
    image: "/fresh-red-papaya.jpg",
    category: "Tropical",
    badge: "Nuevo",
  },
  {
    id: 8,
    name: "Frambuesas",
    price: 9.99,
    image: "/fresh-raspberries.jpg",
    category: "Berries",
  },
]

export function FeaturedProducts() {
  return (
    <section id="productos" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 space-y-4" style={{ animation: "fadeInUp 0.8s ease-out" }}>
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Productos Destacados</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Nuestra Selección Premium
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Frutas frescas seleccionadas cuidadosamente para garantizar la mejor calidad
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              style={{
                animation: `scaleIn 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
