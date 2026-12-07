import { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { MissionSection } from "@/components/mission-section";
import { ServicesSection } from "@/components/services-section";
import { StrengthsSection } from "@/components/strengths-section";
import { FlowSection } from "@/components/flow-section";
import { ContactSection } from "@/components/contact-section";
import { FAQSection } from "@/components/faq-section";
import { ScrollAnimation } from "@/components/ui/scroll-animation";

export const metadata: Metadata = {
  title: "株式会社SAND | 小さな信頼を積み、大きな挑戦を共に",
  description: "AI活用・クリエイティブ・マーケ支援を一気通貫で。株式会社SANDは、Web制作・映像制作・YouTube運用・ライブコマースまで、企業の成長をトータルサポートします。",
};

export default function Page() {
  return (
    <>
      <HeroSection />

      <ScrollAnimation delay={0.2}>
        <MissionSection />
      </ScrollAnimation>

      <ScrollAnimation>
        <ServicesSection />
      </ScrollAnimation>

      <ScrollAnimation>
        <StrengthsSection />
      </ScrollAnimation>

      <ScrollAnimation>
        <FlowSection />
      </ScrollAnimation>

      <ScrollAnimation>
        <FAQSection />
      </ScrollAnimation>

      <ScrollAnimation>
        <ContactSection />
      </ScrollAnimation>
    </>
  );
}