import { Star, ShoppingCart, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card className="group relative overflow-hidden hover:shadow-glow transition-all duration-500 hover:-translate-y-3 bg-card-gradient border-0 animate-fade-in hover-lift rounded-3xl">
      <div className="relative overflow-hidden rounded-t-3xl">
        {/* Product Image */}
        <div className="aspect-square bg-gradient-to-br from-secondary/20 to-muted/20 flex items-center justify-center p-8 relative">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Shimmer Effect */}
          <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {product.featured && (
            <Badge className="bg-accent text-accent-foreground shadow-accent animate-bounce-in font-semibold">
              <Sparkles className="w-3 h-3 mr-1" />
              Öne Çıkan
            </Badge>
          )}
          {discountPercentage > 0 && (
            <Badge variant="destructive" className="animate-pulse font-bold">
              %{discountPercentage} İndirim
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="secondary" className="opacity-75">
              Tükendi
            </Badge>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <Button variant="ghost" size="icon" className="glass-effect border-glass shadow-lg hover:scale-110 transition-all duration-300">
            <Heart className="h-4 w-4 text-white" />
          </Button>
        </div>
      </div>
      
      <CardContent className="p-6 space-y-4">
        {/* Category */}
        <p className="text-sm text-accent font-medium uppercase tracking-wide">{product.category}</p>
        
        {/* Product Name */}
        <h3 className="font-bold text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300 font-display">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 transition-colors duration-200 ${
                  i < Math.floor(product.rating) 
                    ? 'fill-yellow-400 text-yellow-400' 
                    : 'text-gray-300'
                }`} 
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground font-medium">
            ({product.reviews})
          </span>
        </div>
        
        {/* Price */}
        <div className="flex items-end justify-between mb-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-foreground font-display">
                ₺{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-lg line-through text-muted-foreground opacity-75">
                  ₺{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {discountPercentage > 0 && (
              <p className="text-sm text-green-600 font-medium">
                {(product.originalPrice! - product.price).toLocaleString()}₺ tasarruf!
              </p>
            )}
          </div>
        </div>
        
        {/* Add to Cart Button */}
        <Button 
          className="w-full group/btn bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-300 hover:scale-105 font-display text-lg" 
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-5 h-5 mr-3 group-hover/btn:animate-bounce" />
          {product.inStock ? 'Sepete Ekle' : 'Stokta Yok'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;