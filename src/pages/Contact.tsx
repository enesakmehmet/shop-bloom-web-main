import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

const Contact = () => {
  const { cartItems, updateQuantity, removeItem, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleCartClick = () => {
    toast({
      title: "Sepet",
      description: "Sepetiniz boş.",
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mesajınız gönderildi!",
      description: "En kısa sürede size dönüş yapacağız.",
    });
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      details: "0850 123 45 67",
      description: "Pazartesi - Cuma: 09:00 - 18:00"
    },
    {
      icon: Mail,
      title: "E-posta",
      details: "info@electroshop.com",
      description: "24 saat içinde yanıtlıyoruz"
    },
    {
      icon: MapPin,
      title: "Adres",
      details: "Maslak Mahallesi, Teknoloji Caddesi No:42",
      description: "Sarıyer, İstanbul, Türkiye"
    },
    {
      icon: Clock,
      title: "Çalışma Saatleri",
      details: "Pazartesi - Cuma: 09:00 - 18:00",
      description: "Cumartesi: 10:00 - 16:00"
    }
  ];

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
              İletişim
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Sorularınız için bize ulaşın. Müşteri memnuniyeti bizim önceliğimizdir.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <Card 
                    key={index}
                    className="group hover:scale-105 transition-all duration-300 hover:shadow-glow animate-fade-in glass-effect border-glass backdrop-blur-xl"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-glow">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 font-display group-hover:text-primary transition-colors">
                        {info.title}
                      </h3>
                      <p className="text-foreground font-semibold mb-2">
                        {info.details}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {info.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="animate-fade-in">
                <Card className="glass-effect border-glass backdrop-blur-xl">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-8">
                      <div className="w-12 h-12 bg-hero-gradient rounded-xl flex items-center justify-center mr-4 shadow-glow">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold font-display">
                        Mesaj Gönder
                      </h2>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Ad Soyad</label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Adınız ve soyadınız"
                            required
                            className="bg-secondary/50 border-0 focus:ring-2 focus:ring-primary/20 rounded-xl"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">E-posta</label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="E-posta adresiniz"
                            required
                            className="bg-secondary/50 border-0 focus:ring-2 focus:ring-primary/20 rounded-xl"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">Konu</label>
                        <Input
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="Mesajınızın konusu"
                          required
                          className="bg-secondary/50 border-0 focus:ring-2 focus:ring-primary/20 rounded-xl"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">Mesaj</label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Mesajınızı buraya yazın..."
                          required
                          rows={6}
                          className="bg-secondary/50 border-0 focus:ring-2 focus:ring-primary/20 rounded-xl resize-none"
                        />
                      </div>
                      
                      <Button 
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-lg font-bold shadow-elegant hover:shadow-glow hover:scale-105 transition-all duration-300 font-display rounded-xl"
                      >
                        <Send className="mr-3 w-5 h-5" />
                        Mesajı Gönder
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Map & Additional Info */}
              <div className="animate-fade-in delay-200">
                <Card className="glass-effect border-glass backdrop-blur-xl h-full">
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-bold mb-8 font-display">
                      Bizi Ziyaret Edin
                    </h2>
                    
                    {/* Map Placeholder */}
                    <div className="w-full h-64 bg-secondary/30 rounded-2xl mb-8 flex items-center justify-center border border-glass">
                      <div className="text-center">
                        <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                          Harita burada görüntülenecek
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="glass-effect rounded-2xl p-6 border border-glass/50">
                        <h3 className="font-bold text-lg mb-3 font-display">🏢 Mağaza Bilgileri</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Modern ve ferah mağazamızda tüm ürünlerimizi yakından inceleyebilir, 
                          uzman ekibimizden destek alabilirsiniz.
                        </p>
                      </div>
                      
                      <div className="glass-effect rounded-2xl p-6 border border-glass/50">
                        <h3 className="font-bold text-lg mb-3 font-display">🚗 Ulaşım</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Metro: M2 Maslak istasyonuna 5 dakika yürüme mesafesi<br />
                          Otobüs: 42M, 42T hatları<br />
                          Ücretsiz otopark mevcuttur.
                        </p>
                      </div>
                      
                      <div className="glass-effect rounded-2xl p-6 border border-glass/50">
                        <h3 className="font-bold text-lg mb-3 font-display">💳 Ödeme Seçenekleri</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Nakit, kredi kartı, banka kartı ve taksit seçenekleri mevcuttur.
                          12 aya varan taksit imkanı.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-mesh-gradient relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient font-display">
                Sıkça Sorulan Sorular
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                En çok merak edilen sorular ve cevapları
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {[
                {
                  question: "Kargo ücreti ne kadar?",
                  answer: "150 TL ve üzeri alışverişlerde kargo ücretsizdir. Altındaki siparişler için kargo ücreti 15 TL'dir."
                },
                {
                  question: "İade sürem ne kadar?",
                  answer: "Ürünlerinizi 14 gün içinde hiçbir gerekçe göstermeden iade edebilirsiniz."
                },
                {
                  question: "Garanti süresi ne kadar?",
                  answer: "Tüm ürünlerimiz 2 yıl resmi distribütör garantisi ile satılmaktadır."
                },
                {
                  question: "Taksit seçenekleri nelerdir?",
                  answer: "Kredi kartı ile 12 aya kadar taksit yapabilirsiniz. Bazı ürünlerde 0% faizli taksit kampanyalarımız mevcuttur."
                }
              ].map((faq, index) => (
                <Card key={index} className="glass-effect border-glass backdrop-blur-xl animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold mb-4 font-display text-primary">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;

