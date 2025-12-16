import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-light tracking-tight mb-6">
            Dapatkan Penawaran Eksklusif
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan newsletter kami dan dapatkan akses pertama ke produk terbaru, penawaran spesial, dan
            berita teknologi terkini.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <Input
              type="email"
              placeholder="Masukkan email Anda"
              className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/40"
            />
            <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              Berlangganan
            </Button>
          </form>
          <p className="text-sm text-primary-foreground/60 mt-4">
            Kami menghargai privasi Anda. Berhenti berlangganan kapan saja.
          </p>
        </div>
      </div>
    </section>
  )
}
