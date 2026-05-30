"use client";

import { useState, useEffect } from 'react';
import { Plane, Sparkles } from 'lucide-react';
import { PromotionCard } from './promotion-card';
import type { Promotion } from '@/lib/supabase';
import { supabase } from '@/lib/supabase';
import { useSiteTexts } from '@/hooks/use-site-texts';

export function PromotionsSection() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useSiteTexts();

  useEffect(() => {
    loadPromotions();
  }, []);

  const loadPromotions = async () => {
    try {
      const { data, error } = await supabase
        .from('promotions')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPromotions(data || []);
    } catch (error) {
      console.log('Error loading promotions:', error);
      setPromotions([]);
    } finally {
      setLoading(false);
    }
  };

  const featuredPromotions = promotions.filter((p) => p.is_featured);
  const regularPromotions = promotions.filter((p) => !p.is_featured);

  if (loading) {
    return (
      <section id="promocoes" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 rounded-full px-4 py-2 mb-4">
              <Plane className="w-4 h-4 text-[#D4AF37] animate-pulse" />
              <span className="text-[#D4AF37] font-medium text-sm">Carregando ofertas...</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse">
                <div className="h-64 bg-gray-200" />
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-12 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (promotions.length === 0) {
    return (
      <section id="promocoes" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#D4AF37] font-medium text-sm">{t('promotions_empty_badge', 'Promoções em breve')}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#8B3A3A] mb-4">
              {t('promotions_empty_title', 'Novas Ofertas Chegando')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('promotions_empty_subtitle', 'Estamos preparando promoções incríveis para você. Volte em breve!')}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="promocoes" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] font-medium text-sm">{t('promotions_badge', 'Ofertas Especiais')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#8B3A3A] mb-4">
            {t('promotions_title', 'Promoções Imperdíveis')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('promotions_subtitle', 'Encontre as melhores ofertas de passagens aéreas para destinos incríveis. Aproveite preços exclusivos e condições especiais de pagamento.')}
          </p>
        </div>

        {/* Featured Promotions */}
        {featuredPromotions.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-[#D4AF37] rounded-full" />
              <h3 className="text-xl font-bold text-[#8B3A3A]">{t('promotions_featured_title', 'Ofertas em Destaque')}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPromotions.map((promotion, index) => (
                <div
                  key={promotion.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <PromotionCard {...promotion} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Promotions */}
        {regularPromotions.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-[#8B3A3A] rounded-full" />
              <h3 className="text-xl font-bold text-[#8B3A3A]">{t('promotions_all_title', 'Todas as Ofertas')}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPromotions.map((promotion, index) => (
                <div
                  key={promotion.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <PromotionCard {...promotion} is_featured={false} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
