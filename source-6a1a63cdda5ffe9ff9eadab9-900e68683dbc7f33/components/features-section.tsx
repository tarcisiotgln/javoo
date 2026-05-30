"use client";

import { Shield, Clock, CreditCard, HeadphonesIcon, Percent, Plane } from 'lucide-react';
import { useSiteTexts } from '@/hooks/use-site-texts';

const defaultFeatures = [
  { icon: Shield, titleKey: 'feature_1_title', descKey: 'feature_1_desc', defaultTitle: 'Compra Segura', defaultDesc: 'Seus dados protegidos com a mais alta tecnologia de criptografia.' },
  { icon: Clock, titleKey: 'feature_2_title', descKey: 'feature_2_desc', defaultTitle: 'Atendimento 24h', defaultDesc: 'Suporte disponível a qualquer momento para ajudar você.' },
  { icon: CreditCard, titleKey: 'feature_3_title', descKey: 'feature_3_desc', defaultTitle: 'Parcelamento Fácil', defaultDesc: 'Pague em até 12x sem juros no cartão de crédito.' },
  { icon: HeadphonesIcon, titleKey: 'feature_4_title', descKey: 'feature_4_desc', defaultTitle: 'Suporte Exclusivo', defaultDesc: 'Equipe especializada para auxiliar em sua viagem.' },
  { icon: Percent, titleKey: 'feature_5_title', descKey: 'feature_5_desc', defaultTitle: 'Melhores Preços', defaultDesc: 'Descontos exclusivos e promoções imperdíveis.' },
  { icon: Plane, titleKey: 'feature_6_title', descKey: 'feature_6_desc', defaultTitle: 'Companhias Confiáveis', defaultDesc: 'Parceria com as melhores companhias aéreas do país.' },
];

export function FeaturesSection() {
  const { t } = useSiteTexts();

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#8B3A3A] mb-4">
            {t('features_title', 'Por que escolher a Já Voo?')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('features_subtitle', 'Oferecemos a melhor experiência em reservas de viagens, com segurança, comodidade e os melhores preços do mercado.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {defaultFeatures.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-gray-50 hover:bg-gradient-to-br hover:from-[#D4AF37]/5 hover:to-[#8B3A3A]/5 transition-all duration-300 hover:shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#8B3A3A] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#8B3A3A] mb-2">{t(feature.titleKey, feature.defaultTitle)}</h3>
              <p className="text-gray-600 leading-relaxed">{t(feature.descKey, feature.defaultDesc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
