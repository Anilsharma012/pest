import { Shield, Award, Leaf, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Guaranteed Satisfaction",
    description: "We promise – your space stays pest-free, or we'll make it right. 100% satisfaction guaranteed.",
  },
  {
    icon: Award,
    title: "Experienced & Certified Professionals",
    description: "Handled by experts who know pests inside out. Years of experience serving Jaipur.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly & Safe Solutions",
    description: "Powerful on pests, gentle on your family and pets. Using certified eco-friendly chemicals.",
  },
  {
    icon: Clock,
    title: "Quick Service Across Jaipur",
    description: "Fast, same-day pest control service anywhere in Jaipur. We value your time.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Choose Our Pest Control Service?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're not just another pest control company. We're your partners in creating a pest-free environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-border hover:scale-105 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 hover:bg-primary hover:rotate-12 transition-all duration-300 group">
                <feature.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
