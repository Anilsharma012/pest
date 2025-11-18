import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Home, Building2, Hammer, Hotel, Sprout, Factory, TreePine, ShoppingBag, Warehouse } from "lucide-react";

const allServices = [
  {
    icon: Home,
    title: "Residential Pest Control",
    description: "Complete home pest protection - termites, bed bugs, cockroaches, ants, mosquitoes",
  },
  {
    icon: Building2,
    title: "Commercial Pest Control",
    description: "Offices, shops, restaurants, cafes - maintain professional pest-free environment",
  },
  {
    icon: Hammer,
    title: "Pre & Post-Construction Treatment",
    description: "Anti-termite treatment for new buildings and renovations",
  },
  {
    icon: Hotel,
    title: "Hotel & Restaurant Pest Control",
    description: "Specialized solutions for hospitality industry - HACCP compliant",
  },
  {
    icon: Factory,
    title: "Industrial Pest Control",
    description: "Manufacturing units, warehouses, production facilities",
  },
  {
    icon: Warehouse,
    title: "Warehouse Pest Management",
    description: "Storage facilities, godowns, distribution centers",
  },
  {
    icon: TreePine,
    title: "Agricultural Pest Control",
    description: "Farms, nurseries, and agricultural lands",
  },
  {
    icon: ShoppingBag,
    title: "Retail Store Pest Control",
    description: "Shopping malls, supermarkets, retail outlets",
  },
  {
    icon: Sprout,
    title: "Organic Pest Control",
    description: "Eco-friendly, chemical-free solutions safe for families and pets",
  },
];

interface ServicePopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ServicePopup = ({ open, onOpenChange }: ServicePopupProps) => {
  const [selectedService, setSelectedService] = useState("");

  const handleGetNow = (serviceName: string) => {
    const message = `Hi, I need ${serviceName} service in Jaipur. Please provide me with more details and a quote.`;
    const whatsappUrl = `https://wa.me/918233624286?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-foreground">
            Our Pest Control Services in Jaipur
          </DialogTitle>
          <DialogDescription className="text-lg">
            Choose the service you need and get instant assistance via WhatsApp
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {allServices.map((service) => (
            <div
              key={service.title}
              className="border border-border rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:border-primary group animate-fade-in"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-1">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
              </div>
              <Button
                variant="cta"
                size="sm"
                className="w-full"
                onClick={() => handleGetNow(service.title)}
              >
                Get Now
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-muted rounded-lg p-4 border border-border">
          <p className="text-center font-semibold text-foreground">
            📞 Need immediate assistance? Call us now:{" "}
            <a href="tel:8233624286" className="text-primary hover:underline">
              8233624286
            </a>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
