import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/home/HeroSection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import DarkSection from "@/components/sections/home/DarkSection";
import FeaturedWorksSection from "@/components/sections/home/FeaturedWorksSection";
import ProcessSection from "@/components/sections/home/ProcessSection";
import FAQSection from "@/components/sections/home/FAQSection";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <DarkSection />
      <FeaturedWorksSection />
      <ProcessSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
