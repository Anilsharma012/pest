import { MapPin, CheckCircle } from "lucide-react";

const jaipurAreas = [
  "Vaishali Nagar", "Malviya Nagar", "C-Scheme", "Raja Park", "Mansarovar",
  "Jagatpura", "Tonk Road", "Ajmer Road", "JLN Marg", "MI Road",
  "Bani Park", "Civil Lines", "Tilak Nagar", "Sodala", "Pratap Nagar",
  "Nirman Nagar", "Vidhyadhar Nagar", "Shastri Nagar", "Sanganer", "Sitapura Industrial Area",
  "Jhotwara", "Gopalpura", "Bapu Nagar", "Chitrakoot", "Murlipura",
  "Jawahar Nagar", "Gandhi Nagar", "Mahesh Nagar", "Kardhani", "Kukas"
];

export const ServiceAreas = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/918233624286?text=Hi, I need pest control service. Please confirm if you cover my area in Jaipur.", "_blank");
  };

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            We Provide Services In All Areas of Jaipur
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Pest, reliable pest control service available across Jaipur. Same-day service in most areas!
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-card rounded-lg shadow-lg p-8 border border-border mb-8 animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">Coverage Areas in Jaipur</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {jaipurAreas.map((area, index) => (
                <div
                  key={area}
                  className="flex items-center gap-2 p-2 bg-muted/50 rounded hover:bg-primary/10 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{area}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 border-2 border-primary/20 rounded-lg p-8 text-center animate-pulse-glow">
            <h3 className="text-2xl font-bold text-foreground mb-3">
              Don't See Your Area Listed?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              We cover the entire Jaipur region! If your area isn't listed above, don't worry - we still serve you. 
              Contact us now to confirm availability in your location.
            </p>
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-pest-red-dark transition-all duration-300 transform hover:scale-105 shadow-red"
            >
              <MapPin className="h-5 w-5" />
              Check Your Area - WhatsApp Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
