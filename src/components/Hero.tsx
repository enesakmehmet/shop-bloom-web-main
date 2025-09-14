import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Sparkles, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[700px] flex items-center justify-center overflow-hidden bg-mesh-gradient -mt-20 pt-20">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent" />
      </div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary-glow/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="max-w-5xl mx-auto animate-fade-in-up">
          {/* Trust Badge */}
          <div className="flex items-center justify-center space-x-2 mb-6 group">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-bounce" style={{animationDelay: `${i * 0.1}s`}} />
              ))}
            </div>
            <div className="glass-effect px-4 py-2 rounded-full border border-glass">
              <span className="text-sm font-medium">25,000+ Mutlu Müşteri</span>
            </div>
          </div>
          
          {/* Main Heading */}
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-accent animate-pulse mr-3" />
              <span className="text-accent font-medium tracking-wide uppercase text-sm">Premium Teknoloji</span>
              <Sparkles className="w-8 h-8 text-accent animate-pulse ml-3" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight font-display">
              <span className="block animate-slide-in-right">Teknoloji</span>
              <span className="block text-gradient animate-slide-in-right delay-200">
                En İyi Fiyatlarda
              </span>
            </h1>
          </div>
          
          {/* Description */}
          <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed animate-fade-in delay-300">
            En son teknoloji ürünlerini keşfedin. Hızlı kargo, güvenli ödeme ve 
            2 yıl garanti ile alışverişin keyfini çıkarın.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12 animate-bounce-in delay-500">
            <Button 
              asChild
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-xl group shadow-glow hover:shadow-accent transition-all duration-300 hover:scale-105 font-display font-semibold rounded-2xl"
            >
              <Link to="/products">
                <Zap className="mr-3 w-6 h-6 group-hover:animate-pulse" />
                Alışverişe Başla
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </Button>
            
            <Button 
              asChild
              size="lg" 
              variant="outline" 
              className="glass-effect border-glass text-white hover:bg-white/10 px-10 py-4 text-xl backdrop-blur-xl rounded-2xl hover:scale-105 transition-all duration-300 font-display font-semibold"
            >
              <Link to="/categories">
                Kampanyaları Gör
              </Link>
            </Button>
          </div>
          
          {/* Features */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm opacity-80 animate-fade-in delay-700">
            <div className="flex items-center space-x-3 glass-effect px-6 py-3 rounded-2xl">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-medium">Ücretsiz Kargo</span>
            </div>
            <div className="flex items-center space-x-3 glass-effect px-6 py-3 rounded-2xl">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-200"></div>
              <span className="font-medium">Güvenli Ödeme</span>
            </div>
            <div className="flex items-center space-x-3 glass-effect px-6 py-3 rounded-2xl">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-400"></div>
              <span className="font-medium">24/7 Destek</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;