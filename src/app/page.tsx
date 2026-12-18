import { FilmGrainOverlay } from "@/components/FilmGrainOverlay";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FooterCtaSection } from "@/components/FooterCtaSection";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { IntegratedStructureSection } from "@/components/IntegratedStructureSection";
import { LandingExperience } from "@/components/LandingExperience";
import { LocationContactSection } from "@/components/LocationContactSection";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0B]">
      <FilmGrainOverlay />
      <Navbar />
      <LandingExperience>
        <HeroSection />
        <ServicesSection />
        <IntegratedStructureSection />
        <ProcessSection />
        <GallerySection />
        <LocationContactSection />
      </LandingExperience>
      <FooterCtaSection />
      <FloatingWhatsApp />
    </div>
  );
}
