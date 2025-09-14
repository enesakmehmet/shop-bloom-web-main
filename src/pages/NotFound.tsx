import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-mesh-gradient relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="text-center relative z-10 max-w-2xl mx-auto px-6">
        <div className="glass-effect rounded-3xl p-12 border border-glass backdrop-blur-2xl animate-fade-in-up">
          <div className="mb-8">
            <h1 className="text-8xl md:text-9xl font-bold text-gradient mb-4 font-display animate-bounce-in">
              404
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display animate-fade-in delay-200">
              Sayfa Bulunamadı
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in delay-300">
              Aradığınız sayfa mevcut değil veya taşınmış olabilir. 
              Ana sayfaya dönerek alışverişe devam edebilirsiniz.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in delay-500">
            <Button 
              asChild
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg group shadow-elegant hover:shadow-glow transition-all duration-300 hover:scale-105 font-display font-semibold rounded-2xl"
            >
              <a href="/">
                <Home className="mr-3 w-5 h-5" />
                Ana Sayfaya Dön
              </a>
            </Button>
            
            <Button 
              onClick={() => window.history.back()}
              variant="outline" 
              size="lg" 
              className="glass-effect border-glass text-foreground hover:bg-white/10 px-8 py-4 text-lg backdrop-blur-xl rounded-2xl hover:scale-105 transition-all duration-300 font-display font-semibold"
            >
              <ArrowLeft className="mr-3 w-5 h-5" />
              Geri Dön
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
