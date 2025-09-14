import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Plus, Minus, Trash2, X } from "lucide-react";
import { CartItem } from "@/types/product";
import { useState } from "react";

interface CartDrawerProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const CartDrawer = ({ cartItems, onUpdateQuantity, onRemoveItem, onClearCart }: CartDrawerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative hover-lift group"
        >
          <ShoppingCart className="h-5 w-5 group-hover:animate-bounce" />
          {cartItemCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center text-xs p-0 animate-bounce-in bg-accent border-2 border-background"
            >
              {cartItemCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-2xl font-bold text-gradient font-display">
              Sepetim ({cartItemCount})
            </SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex flex-col h-full mt-6">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center">
                <ShoppingCart className="w-12 h-12 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Sepetiniz boş</h3>
                <p className="text-muted-foreground">
                  Alışverişe başlamak için ürünleri sepetinize ekleyin.
                </p>
              </div>
              <Button onClick={() => setIsOpen(false)} className="mt-4">
                Alışverişe Başla
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-4 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="glass-effect rounded-2xl p-4 border border-glass">
                    <div className="flex items-start space-x-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-xl"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-lg mb-2 line-clamp-2">
                          {item.product.name}
                        </h4>
                        <p className="text-primary font-bold text-xl mb-3">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => onUpdateQuantity(item.product.id, Math.max(0, item.quantity - 1))}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-12 text-center font-semibold text-lg">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => onRemoveItem(item.product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-glass pt-6 space-y-4">
                <div className="flex items-center justify-between text-xl font-bold">
                  <span>Toplam:</span>
                  <span className="text-primary">{formatPrice(cartTotal)}</span>
                </div>
                
                <div className="space-y-3">
                  <Button className="w-full text-lg py-6 rounded-2xl font-bold bg-hero-gradient hover:opacity-90 transition-opacity">
                    Siparişi Tamamla
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={onClearCart}
                  >
                    Sepeti Temizle
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;

