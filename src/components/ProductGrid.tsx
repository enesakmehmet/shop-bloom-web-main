import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  title: string;
  onAddToCart: (product: Product) => void;
}

const ProductGrid = ({ products, title, onAddToCart }: ProductGridProps) => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient font-display">
            {title}
          </h2>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
            En popüler ürünlerimizi keşfedin ve özel fırsatlardan yararlanın. 
            Her ürün için kalite garantisi ve hızlı teslimat.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard 
                product={product} 
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>
        
        {products.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="glass-effect rounded-3xl p-12 max-w-md mx-auto">
              <p className="text-muted-foreground text-xl">Henüz ürün bulunmuyor.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;