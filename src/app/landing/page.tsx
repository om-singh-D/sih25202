import HeroSection from '@/components/hero-section';
import Features from '@/components/features-2';
import IntegrationsSection from '@/components/integrations-4';
import StatsSection from '@/components/stats';
import FAQsTwo from '@/components/faqs-2';
import FooterSection from '@/components/footer';

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <Features />
      <IntegrationsSection />
      <StatsSection />
      <FAQsTwo />
      <FooterSection />
    </main>
  );
}
