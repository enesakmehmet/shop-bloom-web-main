import { useState } from "react";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import { mockProducts } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { cartItems, addToCart, updateQuantity, removeItem, clearCart } = useCart();

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            <div className="absolute top-0 left-0 w-full h-full bg-primary/5 rounded-[100px] blur-3xl transform -rotate-12"></div>
          </div>
          
          <div className="container mx-auto px-6 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient font-display">
              Tüm Ürünler
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              En kaliteli teknoloji ürünlerini keşfedin ve ihtiyacınıza uygun olanı bulun.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-muted-foreground w-6 h-6 group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder="Ürün ara..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-16 pr-6 py-6 text-lg bg-secondary/50 border-0 focus:ring-2 focus:ring-primary/20 focus:bg-background transition-all duration-300 rounded-2xl"
                />
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 hover-lift"
                >
                  <Filter className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Products Grid */}
        <ProductGrid
          products={filteredProducts}
          title={searchTerm ? `"${searchTerm}" için arama sonuçları (${filteredProducts.length} ürün)` : `Tüm Ürünler (${filteredProducts.length} ürün)`}
          onAddToCart={addToCart}
        />
      </main>
    </div>
  );
};

export default Products;

