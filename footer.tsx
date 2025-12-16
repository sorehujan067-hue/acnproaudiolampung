export function Footer() {
  return (
    <footer className="bg-secondary/50 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm" />
              <span className="text-xl font-serif font-semibold tracking-tight">TechLux</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Toko elektronik premium yang menghadirkan teknologi terkini dengan desain elegan dan kualitas terbaik.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Produk</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Smartphone
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Audio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Smart Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Wearables
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Perusahaan</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Karir
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Dukungan</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Pusat Bantuan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Garansi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Kebijakan Pengembalian
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Syarat & Ketentuan
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 TechLux. Semua hak dilindungi.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Instagram
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Facebook
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
