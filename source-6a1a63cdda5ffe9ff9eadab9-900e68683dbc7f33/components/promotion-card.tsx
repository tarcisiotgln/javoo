"use client";

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Plane, Luggage, Calendar, Users, CreditCard, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PromotionCardProps {
  id: string;
  destination: string;
  origin_city?: string;
  image_url: string;
  airline: string;
  baggage_included: string;
  price_cash: number;
  installments: number;
  available_dates: string[];
  reservation_link: string;
  is_featured?: boolean;
}

export function PromotionCard({
  destination,
  origin_city = 'São Paulo',
  image_url,
  airline,
  baggage_included,
  price_cash,
  installments,
  available_dates,
  reservation_link,
  is_featured = false,
}: PromotionCardProps) {
  const [passengers, setPassengers] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const totalPrice = price_cash * passengers;
  const installmentValue = totalPrice / installments;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value / 100);
  };

  return (
    <div
      className={`relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
        is_featured ? 'ring-2 ring-[#D4AF37]' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Featured Badge */}
      {is_featured && (
        <div className="absolute top-4 left-4 z-20">
          <Badge className="bg-gradient-to-r from-[#D4AF37] to-[#8B3A3A] text-white border-0 shadow-lg">
            <Star className="w-3 h-3 mr-1 fill-current" />
            Destaque
          </Badge>
        </div>
      )}

      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image_url}
          alt={destination}
          fill
          className={`object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 text-white/80 text-xs mb-1">
            <Plane className="w-3 h-3 text-[#D4AF37]" />
            <span>Saindo de: {origin_city}</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#D4AF37]" />
            {destination}
          </h3>
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <Plane className="w-4 h-4" />
            <span>{airline}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Baggage */}
        <div className="flex items-start gap-3 text-sm text-gray-700">
          <Luggage className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
          <span className="font-medium">{baggage_included}</span>
        </div>

        {/* Available Dates */}
        <div className="flex items-start gap-3 text-sm text-gray-700">
          <Calendar className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-medium block mb-1">Datas disponíveis:</span>
            <div className="flex flex-wrap gap-2">
              {available_dates.slice(0, 3).map((date, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {date}
                </Badge>
              ))}
              {available_dates.length > 3 && (
                <Badge variant="outline" className="text-xs bg-[#D4AF37]/10">
                  +{available_dates.length - 3} mais
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Passengers Selector */}
        <div className="border-t border-gray-100 pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#D4AF37]" />
              Passageiros
            </label>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setPassengers(Math.max(1, passengers - 1))}
                className="px-3 py-2 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                -
              </button>
              <span className="px-4 py-2 font-semibold text-gray-800 min-w-[50px] text-center">
                {passengers}
              </span>
              <button
                onClick={() => setPassengers(passengers + 1)}
                className="px-3 py-2 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                +
              </button>
            </div>
          </div>

          {/* Price Display */}
          <div className="bg-gradient-to-r from-[#D4AF37]/5 to-[#8B3A3A]/5 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Valor total à vista:</span>
            </div>

            <div className="text-3xl font-bold text-[#D4AF37]">
              {formatCurrency(totalPrice)}
            </div>

            {installments > 1 && (
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-medium">
                  ou {installments}x de {formatCurrency(installmentValue)} sem juros
                </span>
              </div>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <Button
          className="w-full bg-gradient-to-r from-[#D4AF37] to-[#8B3A3A] hover:from-[#8B3A3A] hover:to-[#D4AF37] text-white py-6 text-lg shadow-lg transition-all duration-300"
          onClick={() => window.open(reservation_link, '_blank')}
        >
          <span>Reservar Agora</span>
          <Plane className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
