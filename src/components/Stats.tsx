import { Users, Building, Shield, Star } from "lucide-react";
import { useState } from "react";

const stats = [
  {
    icon: Users,
    number: "100%",
    label: "Happy Clients",
    description: "Satisfied customers across Jaipur",
  },
  {
    icon: Building,
    number: "500+",
    label: "Commercial Projects",
    description: "Hotels, restaurants & offices",
  },
  {
    icon: Shield,
    number: "10+",
    label: "Years Experience",
    description: "Trusted pest control experts",
  },
  {
    icon: Star,
    number: "100%",
    label: "Satisfaction Rate",
    description: "Guaranteed pest-free results",
  },
];

export const Stats = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Jaipur Trusts Us</h2>
          <p className="text-xl opacity-90">Numbers that speak for themselves</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="bg-background/10 backdrop-blur-sm rounded-lg p-8 text-center hover:bg-background/20 transition-all duration-300 hover:scale-105 border border-background/20">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div
                  className="text-5xl font-bold mb-2 transition-all duration-500"
                  style={{
                    textShadow: hoveredIndex === index 
                      ? "3px 3px 6px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.6)" 
                      : "2px 2px 4px rgba(0,0,0,0.3)",
                    transform: hoveredIndex === index 
                      ? "perspective(800px) rotateY(10deg) scale(1.1)" 
                      : "perspective(800px) rotateY(0deg)",
                  }}
                >
                  {stat.number}
                </div>
                <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
                <p className="text-sm opacity-80">{stat.description}</p>
              </div>
              
              {/* Tooltip popup on hover */}
              {hoveredIndex === index && (
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-background text-foreground px-4 py-2 rounded-lg shadow-lg z-10 whitespace-nowrap animate-fade-in">
                  <p className="text-sm font-semibold">{stat.description}</p>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                    <div className="border-8 border-transparent border-t-background"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
