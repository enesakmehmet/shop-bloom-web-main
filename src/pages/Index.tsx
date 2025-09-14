import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import { mockProducts } from "@/data/products";
import { useCart } from "@/hooks/use-cart";

const Index = () => {
  const { cartItems, addToCart, updateQuantity, removeItem, clearCart } = useCart();
  const featuredProducts = mockProducts.filter(p => p.featured);
  const regularProducts = mockProducts.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />
      
      <main className="relative pt-20">
        <Hero />
        
        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <ProductGrid
            products={featuredProducts}
            title="Öne Çıkan Ürünler"
            onAddToCart={addToCart}
          />
        )}
        
        {/* All Products */}
        <ProductGrid
          products={regularProducts}
          title="Tüm Ürünler"
          onAddToCart={addToCart}
        />
        
        {/* Newsletter Section */}
        <section className="py-20 bg-mesh-gradient relative overflow-hidden animate-fade-in">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-primary/5 rounded-[100px] blur-3xl transform -rotate-12"></div>
          </div>
          
          <div className="container mx-auto px-6 text-center relative z-10">
            <div className="max-w-3xl mx-auto glass-effect rounded-3xl p-12 border border-glass backdrop-blur-2xl">
              <h3 className="text-4xl md:text-5xl font-bold mb-6 text-gradient font-display">
                Kampanyalardan Haberdar Olun
              </h3>
              <p className="text-muted-foreground mb-10 text-xl leading-relaxed">
                Özel indirimler, yeni ürünler ve kampanyalar için bültenimize abone olun.
                İlk siparişinizde %10 indirim kazanın!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="E-posta adresiniz"
                  className="flex-1 px-6 py-4 rounded-2xl border border-border bg-background/80 backdrop-blur-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 outline-none text-lg font-medium"
                />
                <button className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition-all duration-300 font-bold text-lg shadow-elegant hover:shadow-glow hover:scale-105 font-display">
                  Abone Ol
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="glass-effect border-t border-glass py-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute top-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="animate-fade-in">
              <div className="flex items-center space-x-3 mb-6 group">
                <div className="w-12 h-12 bg-hero-gradient rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-xl font-display">E</span>
                </div>
                <h3 className="text-2xl font-bold text-gradient font-display">
                  ElectroShop
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                En kaliteli teknoloji ürünlerini en uygun fiyatlarda sunan güvenilir adresiniz.
              </p>
            </div>
            
            <div className="animate-fade-in delay-100">
              <h4 className="font-bold mb-6 text-lg font-display">Hızlı Linkler</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">İletişim</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">Kargo & İade</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">Gizlilik Politikası</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in delay-200">
              <h4 className="font-bold mb-6 text-lg font-display">Kategoriler</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">Bilgisayar</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">Telefon</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">Ses & Görüntü</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">Gaming</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in delay-300">
              <h4 className="font-bold mb-6 text-lg font-display">Müşteri Hizmetleri</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center space-x-3">
                  <span className="text-2xl">📞</span>
                  <span>0850 123 45 67</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-2xl">✉️</span>
                  <span>info@electroshop.com</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-2xl">🕒</span>
                  <span>Pazartesi-Cuma 9:00-18:00</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-2xl">📍</span>
                  <span>İstanbul, Türkiye</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-glass pt-8 text-center text-muted-foreground animate-fade-in delay-500">
            <p className="text-lg">&copy; 2024 ElectroShop. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;