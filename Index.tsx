import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import EmergencyBanner from "@/components/EmergencyBanner";
import ReviewsSection from "@/components/ReviewsSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Update document title and meta description for SEO
    document.title = "Goldstream Plumbing & Heating | Victoria BC Plumber 24/7";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Licensed plumber in Victoria, BC. 24/7 emergency service, drain cleaning, water heater repair & more. Fast response, upfront pricing. Call (250) 889-7459"
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Licensed plumber in Victoria, BC. 24/7 emergency service, drain cleaning, water heater repair & more. Fast response, upfront pricing. Call (250) 889-7459";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyUsSection />
        <EmergencyBanner />
        <ReviewsSection />
        <ServiceAreaSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
