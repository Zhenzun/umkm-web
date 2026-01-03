import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-sky-500 flex items-center justify-center text-white font-bold">L</div>
          <span className="text-xl font-bold tracking-tight text-slate-900">LUXIA <span className="text-sky-500 text-xs uppercase tracking-[0.2em] ml-1">Studio</span></span>
        </div>
        
        <nav className="hidden md:flex gap-10 text-sm font-medium text-slate-500">
          <a href="#katalog" className="hover:text-sky-500 transition-colors">Katalog</a>
          <a href="#tentang" className="hover:text-sky-500 transition-colors">Visi Kami</a>
          <a href="#kontak" className="hover:text-sky-500 transition-colors">Bantuan</a>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-slate-500">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Button className="bg-sky-500 hover:bg-sky-600 rounded-full px-6 transition-all duration-300">
            Mulai Belanja
          </Button>
        </div>
      </div>
    </header>
  )
}