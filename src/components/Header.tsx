import { Search, Menu, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import CartDrawer from "./CartDrawer";
import { CartItem } from "@/types/product";

interface HeaderProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const Header = ({ cartItems, onUpdateQuantity, onRemoveItem, onClearCart }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 isolate transition-all duration-300 animate-fade-in ${
      isScrolled 
        ? 'glass-effect backdrop-blur-2xl bg-background/90 supports-[backdrop-filter]:bg-background/80 border-b border-glass shadow-lg' 
        : 'glass-effect backdrop-blur-2xl bg-background/70 supports-[backdrop-filter]:bg-background/60 border-b border-glass'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-10 h-10 bg-hero-gradient rounded-xl flex items-center justify-center shadow-glow animate-pulse-glow">
              <span className="text-white font-bold text-lg font-display">E</span>
            </div>
            <h1 className="text-2xl font-bold text-gradient font-display group-hover:scale-105 transition-transform">
              ElectroShop
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`transition-all duration-300 font-medium hover:scale-105 relative group ${
                location.pathname === '/' ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Anasayfa
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                location.pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            <Link 
              to="/products" 
              className={`transition-all duration-300 font-medium hover:scale-105 relative group ${
                location.pathname === '/products' ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Ürünler
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                location.pathname === '/products' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            <Link 
              to="/categories" 
              className={`transition-all duration-300 font-medium hover:scale-105 relative group ${
                location.pathname === '/categories' ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Kategoriler
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                location.pathname === '/categories' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            <Link 
              to="/contact" 
              className={`transition-all duration-300 font-medium hover:scale-105 relative group ${
                location.pathname === '/contact' ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              İletişim
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                location.pathname === '/contact' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center space-x-2 flex-1 max-w-md mx-8">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Ürün ara..." 
                className="pl-12 bg-secondary/50 border-0 focus:ring-2 focus:ring-primary/20 focus:bg-background transition-all duration-300 rounded-xl"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="lg:hidden hover-lift">
              <Search className="h-5 w-5" />
            </Button>
            
            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover-lift">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass-effect border-glass">
                  <div className="px-3 py-2">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="w-full cursor-pointer">
                      Profilim
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/orders" className="w-full cursor-pointer">
                      Siparişlerim
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={logout}
                    className="text-destructive cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Çıkış Yap
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" asChild className="hidden sm:inline-flex">
                  <Link to="/login">Giriş Yap</Link>
                </Button>
                <Button asChild className="hidden sm:inline-flex bg-hero-gradient hover:opacity-90">
                  <Link to="/register">Üye Ol</Link>
                </Button>
                <Button variant="ghost" size="icon" className="sm:hidden hover-lift">
                  <User className="h-5 w-5" />
                </Button>
              </div>
            )}
            
            {/* Cart Drawer */}
            <CartDrawer
              cartItems={cartItems}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveItem={onRemoveItem}
              onClearCart={onClearCart}
            />

            <Button variant="ghost" size="icon" className="md:hidden hover-lift">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;