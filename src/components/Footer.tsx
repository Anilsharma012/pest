import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Fast Control Services" className="h-12 w-12" />
              <div>
                <h3 className="font-bold text-lg">Pest Control Services</h3>
                <p className="text-sm opacity-80">Jaipur Pest Control</p>
              </div>
            </div>
            <p className="opacity-90 mb-4">
              Leading pest control service provider in Jaipur. Professional, reliable, and eco-friendly solutions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-background/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-background/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-background/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 opacity-90">
              <li>
                <a href="#home" className="hover:text-primary transition-colors">Home</a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">Services</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-primary transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 opacity-90">
              <li>Residential Pest Control</li>
              <li>Commercial Pest Control</li>
              <li>Pre/Post Construction</li>
              <li>Hotel & Industrial</li>
              <li>Organic Solutions</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 opacity-90">
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:8233624286" className="hover:text-primary transition-colors font-semibold">
                    8233624286
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-1 flex-shrink-0" />
                <div>All areas of Jaipur, Rajasthan</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center opacity-80">
          <p>&copy; {currentYear} Pest Control Services. All rights reserved.</p>
          <p className="text-sm mt-2">Best Pest Control Service in Jaipur | Professional & Reliable</p>
        </div>
      </div>
    </footer>
  );
};
