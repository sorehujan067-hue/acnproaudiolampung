import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Audio",
    price: "Rp 3.499.000",
    rating: 4.9,
    image:
      "https://placehold.co/600x600?text=Premium+wireless+headphones+in+elegant+black+finish+with+soft+leather+cushions+on+minimalist+white+background",
  },
  {
    id: 2,
    name: "Smartwatch Elite Series",
    category: "Wearables",
    price: "Rp 5.299.000",
    rating: 4.8,
    image:
      "https://placehold.co/600x600?text=Luxury+smartwatch+with+sleek+metal+body+and+premium+leather+strap+displayed+on+dark+surface",
  },
  {
    id: 3,
    name: "Professional Camera Pro",
    category: "Photography",
    price: "Rp 18.999.000",
    rating: 5.0,
    image:
      "https://placehold.co/600x600?text=High+end+mirrorless+camera+with+professional+lens+on+elegant+marble+surface+with+soft+lighting",
  },
  {
    id: 4,
    name: "Ultra Slim Laptop",
    category: "Computing",
    price: "Rp 24.999.000",
    rating: 4.9,
    image:
      "https://placehold.co/600x600?text=Sleek+metallic+laptop+with+thin+bezels+open+on+modern+desk+with+professional+lighting",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light tracking-tight mb-4">Produk Unggulan</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pilihan terbaik dari koleksi premium kami yang dirancang untuk memenuhi standar tertinggi
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden bg-secondary">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{product.category}</p>
                <h3 className="text-lg font-medium mb-3 group-hover:text-accent transition-colors">{product.name}</h3>
                <div className="flex items-center gap-1 mb-4">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-semibold">{product.price}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  >
                    Beli
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8 bg-transparent">
            Lihat Semua Produk
          </Button>
        </div>
      </div>
    </section>
  )
}
