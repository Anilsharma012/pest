import { Home, Building2, Hammer, Hotel, Sprout, Factory, Warehouse, ShoppingBag, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Home,
    title: "Residential Pest Control",
    description: "Protect your home and family from unwanted pests. Complete solutions for apartments, bungalows, and residential societies.",
    coverage: "Termites, bed bugs, cockroaches, ants, mosquitoes, rodents",
  },
  {
    icon: Building2,
    title: "Commercial Pest Control",
    description: "Keep your business pest-free and maintain a professional environment. Offices, shops, restaurants, cafes covered.",
    coverage: "IT parks, corporate offices, retail shops, food courts",
  },
  {
    icon: Hammer,
    title: "Pre & Post-Construction Treatment",
    description: "Essential anti-termite treatment for new constructions and renovations. Protect your investment from day one.",
    coverage: "Foundation treatment, soil treatment, wood protection",
  },
  {
    icon: Hotel,
    title: "Hotel & Restaurant Pest Control",
    description: "Specialized HACCP-compliant solutions for hospitality industry. Maintain health standards and guest satisfaction.",
    coverage: "5-star hotels, resorts, restaurants, banquet halls",
  },
  {
    icon: Factory,
    title: "Industrial & Manufacturing Pest Control",
    description: "Specialized pest management for production facilities, ensuring quality control and compliance.",
    coverage: "Textile mills, pharmaceutical plants, food processing units, chemical factories",
  },
  {
    icon: Warehouse,
    title: "Warehouse & Storage Pest Control",
    description: "Protect your inventory and goods from pest damage. Regular monitoring and treatment programs.",
    coverage: "Cold storage, distribution centers, godowns, logistics hubs",
  },
  {
    icon: TreePine,
    title: "Agricultural Pest Control",
    description: "Eco-friendly pest management for farms and agricultural lands. Protect your crops and nurseries.",
    coverage: "Farms, nurseries, greenhouses, plantation areas",
  },
  {
    icon: ShoppingBag,
    title: "Retail & Shopping Complex",
    description: "Maintain a pest-free shopping environment. Regular preventive treatments for malls and retail outlets.",
    coverage: "Shopping malls, supermarkets, showrooms, departmental stores",
  },
  {
    icon: Sprout,
    title: "Organic Pest Control Solutions",
    description: "100% eco-friendly, chemical-free treatments safe for your family, pets, and the environment.",
    coverage: "Organic farms, eco-resorts, health-conscious homes",
  },
];

export const Services = () => {
  const handleWhatsApp = (serviceName: string) => {
    const message = `Hi, I need ${serviceName} service in Jaipur. Please provide details and quote.`;
    window.open(`https://wa.me/918233624286?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Comprehensive Pest Control Solutions Across Jaipur
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From homes to industries, hotels to warehouses - we cover all types of pest control services in Jaipur. Trusted by 1000+ clients across residential, commercial, and industrial sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card border border-border rounded-lg p-6 shadow-md hover:shadow-red transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-3 text-sm">{service.description}</p>
              <div className="bg-muted/50 rounded p-2 mb-4">
                <p className="text-xs font-semibold text-foreground mb-1">Coverage:</p>
                <p className="text-xs text-muted-foreground">{service.coverage}</p>
              </div>
              <Button
                variant="cta"
                size="sm"
                className="w-full transform hover:scale-105 transition-all duration-300"
                onClick={() => handleWhatsApp(service.title)}
              >
                Get Quote via WhatsApp
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-muted rounded-lg p-8 max-w-4xl mx-auto border border-border animate-pulse-glow">
            <h3 className="text-2xl font-bold text-foreground mb-3">
              Industrial & Factory Pest Control Specialists
            </h3>
            <p className="text-muted-foreground mb-4">
              We provide specialized pest management for all types of industrial facilities in Jaipur including:
            </p>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-card p-4 rounded-lg">
                <p className="font-semibold text-foreground">Manufacturing</p>
                <p className="text-sm text-muted-foreground">Textile, pharmaceutical, food processing, chemical plants</p>
              </div>
              <div className="bg-card p-4 rounded-lg">
                <p className="font-semibold text-foreground">Storage & Logistics</p>
                <p className="text-sm text-muted-foreground">Warehouses, cold storage, distribution centers</p>
              </div>
              <div className="bg-card p-4 rounded-lg">
                <p className="font-semibold text-foreground">Production Units</p>
                <p className="text-sm text-muted-foreground">Assembly lines, packaging units, quality control areas</p>
              </div>
            </div>
            <Button
              variant="cta"
              size="lg"
              className="transform hover:scale-105 transition-all duration-300"
              onClick={() => handleWhatsApp("Industrial Pest Control")}
            >
              Get Industrial Pest Control Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
