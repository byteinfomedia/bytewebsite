import { EsteemedClients } from "@/components/sections/EsteemedClients";
import { GrowYourBusiness } from "@/components/sections/GrowYourBusiness";
import { OurVision } from "@/components/sections/OurVision";
import { ContactSection } from "@/components/sections/ContactSection";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeServiceCategories } from "@/components/sections/HomeServiceCategories";
import { TrustedTechnologyPartners } from "@/components/sections/TrustedTechnologyPartners";
import { WeSpecializeIn } from "@/components/sections/WeSpecializeIn";

export function HomePage() {
  return (
    <>
      <div className="bg-gradient-to-b from-[#0B1220] via-[#0B1220] to-white"> 
        <HomeHero />
        <WeSpecializeIn />
      </div>
      <OurVision />
      <HomeServiceCategories />
      <EsteemedClients />
      <GrowYourBusiness />
      <TrustedTechnologyPartners />
      <ContactSection />
    </>
  );
} 
