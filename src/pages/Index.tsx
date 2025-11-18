import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { PestsWeHandle } from "@/components/PestsWeHandle";
import { ServiceAreas } from "@/components/ServiceAreas";
import { ContactForm } from "@/components/ContactForm";
import { YouTubeSection } from "@/components/YouTubeSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <Stats />
        <PestsWeHandle />
        <ServiceAreas />
        <ContactForm />
        <YouTubeSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
