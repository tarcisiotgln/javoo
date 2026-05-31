"use client";

import { useCallback } from 'react';

type TextKey = string;

interface SiteTexts {
  [key: string]: string;
}

const defaultTexts: SiteTexts = {
  'header_top_bar_text': 'Sua próxima aventura começa aqui',
  'header_cta_button': 'Fale Conosco',
  'hero_title_line1': 'Sua Próxima Aventura',
  'hero_title_line2': 'Começa Aqui',
  'hero_subtitle': 'Descubra destinos incríveis com preços imperdíveis. Passagens aéreas com até 50% de desconto.',
  'hero_cta_button': 'Ver Promoções',
  'promotions_badge': 'Ofertas Especiais',
  'promotions_title': 'Promoções Imperdíveis',
  'promotions_subtitle': 'Encontre as melhores ofertas de passagens aéreas para destinos incríveis. Aproveite preços exclusivos e condições especiais de pagamento.',
  'promotions_featured_title': 'Ofertas em Destaque',
  'promotions_all_title': 'Todas as Ofertas',
  'promotions_empty_badge': 'Promoções em breve',
  'promotions_empty_title': 'Novas Ofertas Chegando',
  'promotions_empty_subtitle': 'Estamos preparando promoções incríveis para você. Volte em breve!',
};

export function useSiteTexts() {
  const t = useCallback((key: TextKey, fallback: string = '') => {
    return defaultTexts[key] || fallback || key;
  }, []);

  return { t };
}
