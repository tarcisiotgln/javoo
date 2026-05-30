"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useSiteTexts } from '@/hooks/use-site-texts';

export function HeroSection() {
  const { t } = useSiteTexts();

  return (
    <section className="relative min-h-[500px] md:min-h-[600px] flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/62623/wing-plane-flying-cloud-62623.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#8B3A3A]/95 via-[#8B3A3A]/80 to-[#D4AF37]/40" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37]/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in">
          {/* Logo on hero */}
          <div className="mb-8">
            <Image
              src="/Javoo_logo.png"
              alt="Javoo"
              width={280}
              height={96}
              className="h-20 md:h-24 w-auto mx-auto drop-shadow-2xl"
              priority
            />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {t('hero_title_line1', 'Sua Próxima Aventura')}
            <span className="block text-[#D4AF37]">{t('hero_title_line2', 'Começa Aqui')}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            {t('hero_subtitle', 'Descubra destinos incríveis com preços imperdíveis. Passagens aéreas com até 50% de desconto.')}
          </p>

          {/* CTA */}
          <Button
            size="lg"
            className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-white px-8 py-6 text-lg shadow-xl"
            onClick={() => document.getElementById('promocoes')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('hero_cta_button', 'Ver Promoções')}
          </Button>
        </div>
      </div>
    </section>
  );
}
