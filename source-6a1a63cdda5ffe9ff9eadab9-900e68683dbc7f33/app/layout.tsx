import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'JáVoo Espanha - Sua Próxima Aventura Começa Aqui',
  description: 'Encontre as melhores ofertas de passagens aéreas para destinos incríveis. Preços imperdíveis, parcelamento facilitado e destinos de sonhos.',
  openGraph: {
    title: 'JáVoo Espanha - Viagens Premium',
    description: 'As melhores ofertas de passagens aéreas do Brasil',
    images: ['https://images.pexels.com/photos/62623/wing-plane-flying-cloud-62623.jpeg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="min-h-screen bg-white font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
