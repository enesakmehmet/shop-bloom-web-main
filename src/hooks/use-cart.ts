import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Product, CartItem } from '@/types/product';

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  // Load cart from localStorage on hook initialization
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      
      if (existingItem) {
        const updatedItems = prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        
        toast({
          title: "Ürün sepete eklendi!",
          description: `${product.name} sepetinizdeki miktarı artırıldı.`,
        });
        
        return updatedItems;
      } else {
        toast({
          title: "Ürün sepete eklendi!",
          description: `${product.name} sepetinize eklendi.`,
        });
        
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    toast({
      title: "Ürün kaldırıldı",
      description: "Ürün sepetinizden kaldırıldı.",
    });
  };

  const clearCart = () => {
    setCartItems([]);
    toast({
      title: "Sepet temizlendi",
      description: "Tüm ürünler sepetinizden kaldırıldı.",
    });
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return {
    cartItems,
    cartItemCount,
    cartTotal,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
  };
};

