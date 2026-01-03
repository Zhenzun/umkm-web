import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, MessageCircle, ArrowRight, CheckCircle2, 
  Instagram, Facebook, Menu, X, Star, ArrowUpRight, Trash2, Plus, Minus
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// DATA PRODUK
const PRODUCTS = [
  { id: 1, name: "Skyline Ceramic Vase", price: 145000, category: "Decor", tag: "Best Seller", color: "bg-sky-100" },
  { id: 2, name: "Linen Cloud Tote", price: 95000, category: "Fashion", tag: "Limited", color: "bg-blue-50" },
  { id: 3, name: "Azure Glass Set", price: 210000, category: "Kitchen", tag: "New Arrival", color: "bg-sky-50" },
  { id: 4, name: "Oceanic Candle", price: 65000, category: "Decor", tag: "Sale", color: "bg-sky-100" }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Efek Scroll untuk Navbar
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // LOGIKA KERANJANG
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // FUNGSI CHECKOUT WHATSAPP
  const checkoutWA = () => {
    const phone = "628123456789"; // GANTI DENGAN NOMOR UMKM ANDA
    let message = "*Halo Luxia Studio, saya ingin memesan:*\n\n";
    cart.forEach((item, i) => {
      message += `${i+1}. ${item.name} (x${item.qty}) - Rp ${(item.price * item.qty).toLocaleString()}\n`;
    });
    message += `\n*Total: Rp ${totalPrice.toLocaleString()}*\n\nMohon informasi langkah selanjutnya. Terima kasih!`;
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-slate-900 selection:bg-sky-100">
      
      {/* --- SIDEBAR KERANJANG --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black tracking-tighter">KERANJANG ({cart.length})</h2>
                <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(false)}><X /></Button>
              </div>

              <div className="flex-grow overflow-y-auto space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-20 text-slate-400 font-medium">Keranjang masih kosong.</div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 items-center border-b border-slate-50 pb-4">
                      <div className={`w-20 h-20 ${item.color} rounded-2xl shrink-0`} />
                      <div className="flex-grow">
                        <h4 className="font-bold text-sm">{item.name}</h4>
                        <p className="text-sky-600 font-bold text-xs">Rp {item.price.toLocaleString()}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button onClick={() => updateQty(item.id, -1)} className="p-1 border rounded-md hover:bg-slate-50"><Minus size={12}/></button>
                          <span className="text-xs font-bold">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="p-1 border rounded-md hover:bg-slate-50"><Plus size={12}/></button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="pt-6 border-t border-slate-100 space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-slate-400 text-sm font-bold uppercase">Subtotal</span>
                    <span className="text-2xl font-black text-slate-900">Rp {totalPrice.toLocaleString()}</span>
                  </div>
                  <Button onClick={checkoutWA} className="w-full bg-sky-500 hover:bg-sky-600 h-14 rounded-2xl font-bold text-md">
                    Checkout via WhatsApp
                  </Button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md border-b border-sky-50 py-4" : "bg-transparent py-8"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-lg shadow-sky-200">
              <ShoppingBag className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">Luxia<span className="text-sky-500">.</span></span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
              <div className="p-3 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-sky-50 transition-colors">
                <ShoppingBag className="w-5 h-5 text-slate-700" />
              </div>
              {cart.length > 0 && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 bg-sky-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cart.length}
                </motion.span>
              )}
            </div>
            <Button className="hidden sm:flex bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 font-bold text-xs uppercase tracking-widest shadow-xl">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <section className="relative pt-48 pb-32">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-8 bg-sky-50 text-sky-600 border-none px-6 py-2 rounded-full font-bold">
              EST. 2026 • PREMIUM QUALITY
            </Badge>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[0.85] tracking-tighter">
              AESTHETIC <br /> <span className="text-sky-500">LIVING.</span>
            </h1>
            <p className="max-w-xl mx-auto text-slate-500 text-lg mb-12 font-medium">
              Sederhanakan ruang Anda dengan koleksi esensial yang dikurasi khusus untuk kenyamanan harian.
            </p>
            <Button size="lg" className="bg-sky-500 hover:bg-sky-600 h-16 px-12 rounded-2xl text-md font-bold shadow-2xl shadow-sky-200">
              Mulai Belanja Sekarang
            </Button>
          </motion.div>
        </div>
      </section>

      {/* --- KATALOG --- */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((item) => (
            <div key={item.id} className="group">
              <div className={`aspect-square ${item.color} rounded-[2.5rem] relative overflow-hidden transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-2`}>
                <div className="absolute top-6 left-6">
                  <Badge className="bg-white/90 text-slate-900 border-none px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                    {item.tag}
                  </Badge>
                </div>
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="w-12 h-12 text-sky-200" />
                </div>
                <button 
                  onClick={() => addToCart(item)}
                  className="absolute bottom-6 right-6 bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl translate-y-20 group-hover:translate-y-0 transition-all duration-300 hover:bg-sky-500 hover:text-white"
                >
                  <Plus className="w-6 h-6" />
                </button>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                <p className="text-sky-600 font-black mt-1">Rp {item.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-50 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-400 font-bold text-xs tracking-widest uppercase">© 2026 LUXIA STUDIO • MADE WITH REACT 19</p>
        </div>
      </footer>
    </div>
  );
}