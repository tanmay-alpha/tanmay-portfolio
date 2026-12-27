import { Hero } from "@/components/ui/hero";
import { WorkSection } from "@/components/ui/work-section";
import { MoreWorkSection } from "@/components/ui/more-work-section";
import { MarketsSection } from "@/components/ui/markets-section";
import { ExperienceSection } from "@/components/ui/experience-section";
import { ServicesSection } from "@/components/ui/services-section";
import { AboutSection } from "@/components/ui/about-section";
import { StackSection } from "@/components/ui/stack-section";
import { ContactSection } from "@/components/ui/contact-section";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <WorkSection />
        <MoreWorkSection />
        <MarketsSection />
        <ExperienceSection />
        <ServicesSection />
        <AboutSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
