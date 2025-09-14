import { useState } from "react";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import { mockProducts } from "@/data/products";
import { Card, CardContent } from "@/components/ui/card";
import { Laptop, Smartphone, Headphones, Gamepad2, Camera, Watch, Tablet, Monitor } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

const Categories = () => {
  const { cartItems, addToCart, updateQuantity, removeItem, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 'laptop', name: 'Bilgisayar & Laptop', icon: Laptop, count: mockProducts.filter(p => p.category === 'laptop').length },
    { id: 'smartphone', name: 'Telefon & Tablet', icon: Smartphone, count: mockProducts.filter(p => p.category === 'smartphone').length },
    { id: 'headphones', name: 'Ses & Görüntü', icon: Headphones, count: mockProducts.filter(p => p.category === 'headphones').length },
    { id: 'smartwatch', name: 'Akıllı Saatler', icon: Watch, count: mockProducts.filter(p => p.category === 'smartwatch').length },
    { id: 'gaming', name: 'Gaming', icon: Gamepad2, count: 0 },
    { id: 'camera', name: 'Kamera & Foto', icon: Camera, count: 0 },
    { id: 'tablet', name: 'Tablet', icon: Tablet, count: 0 },
    { id: 'monitor', name: 'Monitör', icon: Monitor, count: 0 },
  ];


  const filteredProducts = selectedCategory 
    ? mockProducts.filter(product => product.category === selectedCategory)
    : mockProducts;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />
      
      <main className="relative pt-28 pb-16">
        {/* Hero Section */}
        <section className="py-20 bg-mesh-gradient relative overflow-hidden animate-fade-in">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-full h-full bg-accent/5 rounded-[100px] blur-3xl transform rotate-12"></div>
          </div>
          
          <div className="container mx-auto px-6 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient font-display">
              Kategoriler
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              İhtiyacınıza uygun kategoriyi seçin ve size özel ürünleri keşfedin.
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <Card 
                    key={category.id}
                    className={`group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-glow animate-fade-in glass-effect border-glass backdrop-blur-xl ${
                      selectedCategory === category.id ? 'ring-2 ring-primary bg-primary/10' : ''
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                  >
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-glow">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 font-display group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground text-lg">
                        {category.count} ürün
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
        
        {/* Products Grid */}
        {filteredProducts.length > 0 && (
          <ProductGrid
            products={filteredProducts}
            title={selectedCategory 
              ? `${categories.find(c => c.id === selectedCategory)?.name} (${filteredProducts.length} ürün)`
              : `Tüm Ürünler (${filteredProducts.length} ürün)`
            }
            onAddToCart={addToCart}
          />
        )}

        {filteredProducts.length === 0 && selectedCategory && (
          <section className="py-16">
            <div className="container mx-auto px-6 text-center">
              <div className="glass-effect rounded-3xl p-16 border border-glass backdrop-blur-2xl max-w-2xl mx-auto">
                <h3 className="text-3xl font-bold mb-4 font-display">
                  Bu kategoride henüz ürün bulunmuyor
                </h3>
                <p className="text-muted-foreground text-lg mb-8">
                  Yakında bu kategoriye yeni ürünler eklenecek. Diğer kategorileri inceleyebilirsiniz.
                </p>
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition-all duration-300 font-bold text-lg shadow-elegant hover:shadow-glow hover:scale-105 font-display"
                >
                  Tüm Ürünleri Gör
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Categories;

