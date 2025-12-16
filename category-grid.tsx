import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    id: 1,
    name: "Smartphone",
    count: "24 Produk",
    image:
      "https://placehold.co/800x600?text=Premium+smartphones+arranged+elegantly+on+marble+surface+with+sophisticated+lighting",
  },
  {
    id: 2,
    name: "Audio",
    count: "18 Produk",
    image: "https://placehold.co/800x600?text=High+end+headphones+and+speakers+displayed+in+minimalist+luxury+setup",
  },
  {
    id: 3,
    name: "Smart Home",
    count: "32 Produk",
    image:
      "https://placehold.co/800x600?text=Modern+smart+home+devices+in+contemporary+interior+with+warm+ambient+lighting",
  },
  {
    id: 4,
    name: "Wearables",
    count: "15 Produk",
    image: "https://placehold.co/800x600?text=Luxury+smartwatches+and+fitness+trackers+on+premium+display+stand",
  },
  {
    id: 5,
    name: "Computing",
    count: "28 Produk",
    image: "https://placehold.co/800x600?text=Professional+laptops+and+tablets+in+elegant+workspace+environment",
  },
  {
    id: 6,
    name: "Gaming",
    count: "21 Produk",
    image:
      "https://placehold.co/800x600?text=Premium+gaming+peripherals+with+RGB+lighting+on+dark+sophisticated+desk+setup",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light tracking-tight mb-4">Jelajahi Kategori</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Temukan perangkat elektronik sempurna untuk setiap kebutuhan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="group relative overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-medium mb-2">{category.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/80">{category.count}</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
