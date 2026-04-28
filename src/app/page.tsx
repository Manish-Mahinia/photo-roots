import { LeadCaptureModal } from "@/components/conversion/LeadCaptureModal";
import { WhatsAppFloat } from "@/components/conversion/WhatsAppFloat";
import { AboutSection } from "@/components/home/AboutSection";
import { AIRecommendations } from "@/components/home/AIRecommendations";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { GrowthStrip } from "@/components/home/GrowthStrip";
import { Hero } from "@/components/home/Hero";
import { MasonryGallery } from "@/components/home/MasonryGallery";
import { PackageBuilder } from "@/components/home/PackageBuilder";
import { QuickContact } from "@/components/home/QuickContact";
import { ScrollStory } from "@/components/home/ScrollStory";
import { SocialProof } from "@/components/home/SocialProof";
import { VideoShowcase } from "@/components/home/VideoShowcase";

export default function HomePage() {
  return (
    <>
      <GrowthStrip />
      <Hero />
      <FeaturedServices />
      <MasonryGallery />
      <AIRecommendations />
      <PackageBuilder />
      <ScrollStory />
      <VideoShowcase />
      <SocialProof />
      <AboutSection />
      <QuickContact />
      <WhatsAppFloat />
      <LeadCaptureModal />
    </>
  );
}
