"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Youtube, Mail, MapPin, MessageCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSiteTexts } from '@/hooks/use-site-texts';

export function Footer() {
  const [destinationNames, setDestinationNames] = useState<string[]>([]);
  const { t } = useSiteTexts();

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      const { data, error } = await supabase
        .from('destinations')
        .select('name')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      if (error) throw error;
      setDestinationNames((data || []).map((d: { name: string }) => d.name));
    } catch {
      setDestinationNames([]);
    }
  };

  return (
    <footer className="bg-[#8B3A3A] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/Javoo_logo.png"
                alt="Javoo"
                width={140}
                height={48}
                className="h-10 w-auto"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('footer_brand_text', 'Sua agência de viagens de confiança. Ofertas imperdíveis para destinos incríveis ao redor do mundo.')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-[#D4AF37]">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#promocoes" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Promoções
                </Link>
              </li>
              <li>
                <Link href="#destinos" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Destinos
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Destinations - Dynamic */}
          <div>
            <h3 className="font-semibold mb-4 text-[#D4AF37]">Destinos Populares</h3>
            {destinationNames.length > 0 ? (
              <ul className="space-y-2">
                {destinationNames.map((name) => (
                  <li key={name} className="text-gray-300 text-sm">{name}</li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-2">
                <li className="text-gray-500 text-sm italic">Nenhum destino cadastrado</li>
              </ul>
            )}
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-[#D4AF37]">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a href="http://wa.me/34631638487" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 text-sm hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                  +34 631 63 84 87
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-300 text-sm">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                javooespanha@gmail.com
              </li>
              <li className="flex items-center gap-2 text-gray-300 text-sm">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                Espanha
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} {t('footer_copyright', 'JáVoo Espanha. Todos os direitos reservados.')}</p>
        </div>
      </div>
    </footer>
  );
}
