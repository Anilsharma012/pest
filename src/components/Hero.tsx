import { useState, useEffect } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServicePopup } from "@/components/ServicePopup";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/918233624286?text=Hi, I need pest control services in Jaipur", "_blank");
  };

  return (
    <>
      <section id="home" className="relative min-h-screen flex items-center pt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Professional Pest Control Service in Jaipur"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-background mb-4 leading-tight animate-slide-up">
              Jaipur's Most Trusted
              <span className="block text-primary animate-pulse-glow">Pest Control Service</span>
            </h1>
            <p className="text-xl md:text-2xl text-background/90 mb-6 font-medium animate-fade-in">
              Effective • Reliable • Professional • Available 24/7
            </p>
            <p className="text-lg text-background/80 mb-8 max-w-2xl animate-fade-in">
              Say goodbye to termites, bed bugs, cockroaches, and mosquitoes! We provide eco-friendly,
              certified pest control solutions with guaranteed satisfaction across all of Jaipur.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-scale-in">
              <Button
                variant="cta"
                size="lg"
                className="text-lg px-8 py-6 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
                onClick={scrollToContact}
              >
                Get Free Quote Now
              </Button>
              <Button
                variant="outlineLight"
                size="lg"
                className="text-lg px-8 py-6 transform hover:scale-105 transition-all duration-300"
                onClick={handleWhatsApp}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </Button>
              <Button
                variant="default"
                size="lg"
                className="text-lg px-8 py-6 bg-background text-primary hover:bg-background/90 transform hover:scale-105 transition-all duration-300"
                onClick={() => setShowPopup(true)}
              >
                View All Services
              </Button>
            </div>

            <div className="flex items-center gap-4 p-4 bg-background/10 backdrop-blur-sm rounded-lg border border-background/20 max-w-md animate-bounce-slow">
              <Phone className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-background/80 font-medium">Call Us Now For Instant Service</p>
                <a
                  href="tel:8233624286"
                  className="text-2xl font-bold text-background hover:text-primary transition-colors"
                  style={{
                    textShadow: "2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(255,255,255,0.5)",
                    transform: "perspective(500px) rotateX(5deg)",
                    display: "inline-block",
                  }}
                >
                  8233624286
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicePopup open={showPopup} onOpenChange={setShowPopup} />
    </>
  );
};
