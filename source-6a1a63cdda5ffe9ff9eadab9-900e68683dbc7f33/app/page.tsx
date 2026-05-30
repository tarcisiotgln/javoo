import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { PromotionsSection } from '@/components/promotions-section';
import { FeaturesSection } from '@/components/features-section';
import { DestinationsSection } from '@/components/destinations-section';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'JáVoo Espanha - Sua Próxima Aventura Começa Aqui',
  description: 'Encontre as melhores ofertas de passagens aéreas para destinos incríveis.',
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <PromotionsSection />
      <FeaturesSection />
      <DestinationsSection />
      <Footer />
    </main>
  );
}
