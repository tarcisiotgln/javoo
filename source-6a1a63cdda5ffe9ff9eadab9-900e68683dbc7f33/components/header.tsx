"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSiteTexts } from '@/hooks/use-site-texts';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useSiteTexts();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#8B3A3A]/95 via-[#8B3A3A]/80 to-[#D4AF37]/40 text-white text-xs py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3 h-3" />
              +34 631 63 84 87
            </span>
            <span>javooespanha@gmail.com</span>
          </div>
          <span>{t('header_top_bar_text', 'Sua próxima aventura começa aqui')}</span>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-gradient-to-r from-[#8B3A3A] via-[#8B3A3A] to-[#D4AF37] shadow-lg border-b border-gray-100'
            : 'bg-gradient-to-r from-[#8B3A3A]/95 via-[#8B3A3A]/80 to-[#D4AF37]/40 backdrop-blur-md'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image
                src="/Javoo_logo.png"
                alt="Javoo"
                width={140}
                height={48}
                className="h-10 w-auto"
                priority
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="#promocoes"
                className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors"
              >
                Promoções
              </Link>
              <Link
                href="#destinos"
                className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors"
              >
                Destinos
              </Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex">
              <a href="http://wa.me/34631638487" target="_blank" rel="noopener noreferrer">
                <Button className="bg-[#D4AF37] hover:bg-[#8B3A3A] text-white transition-all">
                  {t('header_cta_button', 'Fale Conosco')}
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-slide-in">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <Link
                href="#promocoes"
                className="text-base font-medium text-[#8B3A3A] py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Promoções
              </Link>
              <Link
                href="#destinos"
                className="text-base font-medium text-[#8B3A3A] py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Destinos
              </Link>
              <a href="http://wa.me/34631638487" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="bg-[#D4AF37] text-white w-full mt-2">
                  {t('header_cta_button', 'Fale Conosco')}
                </Button>
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
