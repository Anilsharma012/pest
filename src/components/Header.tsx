import { useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const services = [
  "Residential Pest Control",
  "Commercial Pest Control",
  "Pre & Post-Construction Treatment",
  "Hotel & Industrial Pest Control",
  "Organic Pest Control Solutions",
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="Fast Control Services" className="h-12 w-12" />
            <div>
              <h1 className="text-lg font-bold text-foreground">Pest Control Services</h1>
              <p className="text-xs text-muted-foreground">Jaipur Pest Control</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Home
            </button>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium">
                Services <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover z-[100]">
                {services.map((service) => (
                  <DropdownMenuItem
                    key={service}
                    onClick={() => scrollToSection("services")}
                    className="cursor-pointer"
                  >
                    {service}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => scrollToSection("why-choose-us")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Contact
            </button>
          </div>

          {/* Phone CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:8233624286" className="flex items-center gap-2 text-primary font-semibold">
              <Phone className="h-5 w-5" />
              <span>8233624286</span>
            </a>
            <Button variant="cta" onClick={() => scrollToSection("contact")}>
              Get Free Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-foreground"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-4 border-t border-border pt-4">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors font-medium"
            >
              Home
            </button>
            <div className="space-y-2">
              <p className="text-foreground font-medium">Services</p>
              {services.map((service) => (
                <button
                  key={service}
                  onClick={() => scrollToSection("services")}
                  className="block w-full text-left pl-4 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {service}
                </button>
              ))}
            </div>
            <button
              onClick={() => scrollToSection("why-choose-us")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors font-medium"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors font-medium"
            >
              Contact
            </button>
            <a href="tel:8233624286" className="flex items-center gap-2 text-primary font-semibold">
              <Phone className="h-5 w-5" />
              <span>Call Us: 8233624286</span>
            </a>
            <Button variant="cta" className="w-full" onClick={() => scrollToSection("contact")}>
              Get Free Quote
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};
