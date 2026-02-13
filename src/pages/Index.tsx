import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import BeliefSection from "@/components/BeliefSection";
import CommitmentSection from "@/components/CommitmentSection";
import ImpactSection from "@/components/ImpactSection";
import MethodSection from "@/components/MethodSection";
import DonateSection from "@/components/DonateSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <ScrollProgress />
    <Navbar />
    <HeroSection />
    <MissionSection />
    <BeliefSection />
    <CommitmentSection />
    <ImpactSection />
    <MethodSection />
    <GallerySection />
    <DonateSection />
    <Footer />
  </div>
);

export default Index;
