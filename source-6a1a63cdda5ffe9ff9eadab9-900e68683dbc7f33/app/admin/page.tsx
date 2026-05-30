"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plane,
  Plus,
  Edit,
  Trash2,
  Star,
  ArrowRight,
  Save,
  X,
  MapPin,
  Calendar,
  DollarSign,
  ImageIcon,
  Link as LinkIcon,
  Luggage,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Globe,
  Lock,
  Type,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import type { Promotion, Destination } from '@/lib/supabase';
import type { SiteText } from '@/hooks/use-site-texts';

type AdminTab = 'promotions' | 'destinations' | 'texts';

const initialPromotion = {
  destination: '',
  origin_city: 'São Paulo',
  image_url: '',
  airline: '',
  baggage_included: 'Bagagem de mão',
  price_cash: 0,
  installments: 1,
  available_dates: [] as string[],
  reservation_link: '',
  is_featured: false,
  is_active: true,
};

const initialDestination = {
  name: '',
  image_url: '',
  description: '',
  is_active: true,
};

const ADMIN_PASSWORD = '1025';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('promotions');
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null);
  const [editingDestination, setEditingDestination] = useState<Destination | null>(null);
  const [formData, setFormData] = useState(initialPromotion);
  const [destFormData, setDestFormData] = useState(initialDestination);
  const [dateInput, setDateInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [siteTexts, setSiteTexts] = useState<SiteText[]>([]);
  const [editingText, setEditingText] = useState<SiteText | null>(null);
  const [textFormValue, setTextFormValue] = useState('');
  const [textFilterCategory, setTextFilterCategory] = useState('all');

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError('');
      sessionStorage.setItem('admin_authenticated', 'true');
    } else {
      setPasswordError('Senha incorreta');
      setPasswordInput('');
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem('admin_authenticated') === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadPromotions();
      loadDestinations();
      loadSiteTexts();
    }
  }, [isAuthenticated]);

  const loadPromotions = async () => {
    try {
      const { data, error } = await supabase
        .from('promotions')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setPromotions(data || []);
    } catch (error) {
      console.error('Error loading promotions:', error);
    }
  };

  const loadDestinations = async () => {
    try {
      const { data, error } = await supabase
        .from('destinations')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setDestinations(data || []);
    } catch (error) {
      console.error('Error loading destinations:', error);
    }
  };

  const loadSiteTexts = async () => {
    try {
      const { data, error } = await supabase
        .from('site_texts')
        .select('*')
        .order('category', { ascending: true });
      if (error) throw error;
      setSiteTexts(data || []);
    } catch (error) {
      console.error('Error loading site texts:', error);
    }
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  // --- PROMOTION HANDLERS ---
  const handleAddDate = () => {
    if (dateInput.trim()) {
      setFormData({ ...formData, available_dates: [...formData.available_dates, dateInput.trim()] });
      setDateInput('');
    }
  };

  const handleRemoveDate = (index: number) => {
    setFormData({ ...formData, available_dates: formData.available_dates.filter((_, i) => i !== index) });
  };

  const handlePromotionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...formData, price_cash: Number(formData.price_cash) };
      if (editingPromotion?.id) {
        const { error } = await supabase.from('promotions').update(payload).eq('id', editingPromotion.id);
        if (error) throw error;
        showNotification('success', 'Promoção atualizada com sucesso!');
      } else {
        const { error } = await supabase.from('promotions').insert(payload);
        if (error) throw error;
        showNotification('success', 'Promoção criada com sucesso!');
      }
      setIsFormOpen(false);
      setFormData(initialPromotion);
      setEditingPromotion(null);
      loadPromotions();
    } catch (error) {
      console.error('Error saving promotion:', error);
      showNotification('error', 'Erro ao salvar promoção');
    } finally {
      setLoading(false);
    }
  };

  const handleEditPromotion = (promotion: Promotion) => {
    setEditingPromotion(promotion);
    setEditingDestination(null);
    setFormData({
      destination: promotion.destination,
      origin_city: promotion.origin_city || 'São Paulo',
      image_url: promotion.image_url,
      airline: promotion.airline,
      baggage_included: promotion.baggage_included,
      price_cash: promotion.price_cash,
      installments: promotion.installments,
      available_dates: promotion.available_dates,
      reservation_link: promotion.reservation_link,
      is_featured: promotion.is_featured,
      is_active: promotion.is_active,
    });
    setIsFormOpen(true);
  };

  const handleDeletePromotion = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta promoção?')) return;
    try {
      const { error } = await supabase.from('promotions').delete().eq('id', id);
      if (error) throw error;
      showNotification('success', 'Promoção excluída com sucesso!');
      loadPromotions();
    } catch (error) {
      console.error('Error deleting promotion:', error);
      showNotification('error', 'Erro ao excluir promoção');
    }
  };

  const handleToggleFeatured = async (id: string, isFeatured: boolean) => {
    try {
      const { error } = await supabase.from('promotions').update({ is_featured: !isFeatured }).eq('id', id);
      if (error) throw error;
      loadPromotions();
    } catch (error) {
      console.error('Error updating promotion:', error);
    }
  };

  const handleTogglePromotionActive = async (id: string, isActive: boolean) => {
    try {
      const { error } = await supabase.from('promotions').update({ is_active: !isActive }).eq('id', id);
      if (error) throw error;
      loadPromotions();
    } catch (error) {
      console.error('Error updating promotion:', error);
    }
  };

  // --- DESTINATION HANDLERS ---
  const handleDestinationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingDestination?.id) {
        const { error } = await supabase.from('destinations').update(destFormData).eq('id', editingDestination.id);
        if (error) throw error;
        showNotification('success', 'Destino atualizado com sucesso!');
      } else {
        const { error } = await supabase.from('destinations').insert(destFormData);
        if (error) throw error;
        showNotification('success', 'Destino criado com sucesso!');
      }
      setIsFormOpen(false);
      setDestFormData(initialDestination);
      setEditingDestination(null);
      loadDestinations();
    } catch (error) {
      console.error('Error saving destination:', error);
      showNotification('error', 'Erro ao salvar destino');
    } finally {
      setLoading(false);
    }
  };

  const handleEditDestination = (destination: Destination) => {
    setEditingDestination(destination);
    setEditingPromotion(null);
    setDestFormData({
      name: destination.name,
      image_url: destination.image_url,
      description: destination.description,
      is_active: destination.is_active,
    });
    setIsFormOpen(true);
  };

  const handleDeleteDestination = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este destino?')) return;
    try {
      const { error } = await supabase.from('destinations').delete().eq('id', id);
      if (error) throw error;
      showNotification('success', 'Destino excluído com sucesso!');
      loadDestinations();
    } catch (error) {
      console.error('Error deleting destination:', error);
      showNotification('error', 'Erro ao excluir destino');
    }
  };

  const handleToggleDestinationActive = async (id: string, isActive: boolean) => {
    try {
      const { error } = await supabase.from('destinations').update({ is_active: !isActive }).eq('id', id);
      if (error) throw error;
      loadDestinations();
    } catch (error) {
      console.error('Error updating destination:', error);
    }
  };

  // --- SITE TEXT HANDLERS ---
  const handleEditText = (text: SiteText) => {
    setEditingText(text);
    setTextFormValue(text.value);
  };

  const handleSaveText = async () => {
    if (!editingText) return;
    setLoading(true);
    try {
      const { error } = await supabase
        .from('site_texts')
        .update({ value: textFormValue, updated_at: new Date().toISOString() })
        .eq('id', editingText.id);
      if (error) throw error;
      showNotification('success', 'Texto atualizado com sucesso!');
      setEditingText(null);
      setTextFormValue('');
      loadSiteTexts();
    } catch (error) {
      console.error('Error saving site text:', error);
      showNotification('error', 'Erro ao salvar texto');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEditText = () => {
    setEditingText(null);
    setTextFormValue('');
  };

  const categories = Array.from(new Set(siteTexts.map(t => t.category))).sort();
  const filteredTexts = textFilterCategory === 'all'
    ? siteTexts
    : siteTexts.filter(t => t.category === textFilterCategory);

  const categoryLabels: Record<string, string> = {
    header: 'Header',
    hero: 'Hero',
    promotions: 'Promoções',
    features: 'Diferenciais',
    destinations: 'Destinos',
    footer: 'Rodapé',
    geral: 'Geral',
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value / 100);
  };

  const getPublicUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}`;
    }
    return '';
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#8B3A3A] via-[#D4AF37] to-[#8B3A3A] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="flex justify-center mb-6">
            <Image
              src="/Javoo_logo.png"
              alt="Javoo"
              width={160}
              height={54}
              className="h-12 w-auto"
            />
          </div>
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
              <Lock className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h1 className="text-2xl font-bold text-[#8B3A3A] mb-2">Acesso Restrito</h1>
            <p className="text-gray-600 text-sm">Digite a senha para acessar o painel administrativo</p>
          </div>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Digite a senha"
                className="mt-1"
                autoFocus
              />
              {passwordError && (
                <p className="text-red-500 text-sm mt-2">{passwordError}</p>
              )}
            </div>
            <Button type="submit" className="w-full bg-[#D4AF37] hover:bg-[#8B3A3A] text-white">
              Entrar
            </Button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Image
                  src="/Javoo_logo.png"
                  alt="Javoo"
                  width={120}
                  height={40}
                  className="h-8 w-auto"
                />
              </div>
              <Badge className="bg-[#D4AF37] text-white border-0 ml-2">Painel Administrativo</Badge>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => {
                  navigator.clipboard.writeText(getPublicUrl());
                  showNotification('success', 'Link copiado!');
                }}
              >
                <ExternalLink className="w-4 h-4" />
                Copiar Link do Site
              </Button>
              <Link href="/" target="_blank">
                <Button className="bg-[#D4AF37] hover:bg-[#8B3A3A] text-white gap-2">
                  <ArrowRight className="w-4 h-4" />
                  Ver Site Público
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div
          className={`fixed top-20 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-lg animate-slide-in ${
            notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
          } text-white`}
        >
          {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Info Banner */}
        <div className="mb-8 bg-gradient-to-r from-[#D4AF37]/10 to-[#8B3A3A]/10 rounded-2xl p-6 border border-[#D4AF37]/20">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#8B3A3A] mb-2 flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-[#D4AF37]" />
                Link do seu site público
              </h2>
              <p className="text-gray-600 text-sm mb-3">
                Compartilhe este link com seus clientes para que eles vejam as promoções
              </p>
              <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 border border-gray-200">
                <span className="text-sm text-gray-700 font-mono">{getPublicUrl()}</span>
              </div>
            </div>
            <Button
              onClick={() => {
                navigator.clipboard.writeText(getPublicUrl());
                showNotification('success', 'Link copiado para a área de transferência!');
              }}
              className="bg-[#D4AF37] hover:bg-[#113a60] text-white"
            >
              Copiar Link
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('promotions')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'promotions'
                ? 'bg-[#D4AF37] text-white shadow-lg'
                : 'bg-white text-[#8B3A3A] hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Plane className="w-4 h-4" />
            Promoções
          </button>
          <button
            onClick={() => setActiveTab('destinations')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'destinations'
                ? 'bg-[#D4AF37] text-white shadow-lg'
                : 'bg-white text-[#8B3A3A] hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Globe className="w-4 h-4" />
            Destinos
          </button>
          <button
            onClick={() => setActiveTab('texts')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'texts'
                ? 'bg-[#D4AF37] text-white shadow-lg'
                : 'bg-white text-[#8B3A3A] hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Type className="w-4 h-4" />
            Textos do Site
          </button>
        </div>

        {/* === PROMOTIONS TAB === */}
        {activeTab === 'promotions' && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#8B3A3A]">Gerenciar Promoções</h1>
                <p className="text-gray-600 text-sm mt-1">Adicione, edite e remova promoções de viagens</p>
              </div>
              <Button
                onClick={() => {
                  setEditingPromotion(null);
                  setEditingDestination(null);
                  setFormData(initialPromotion);
                  setActiveTab('promotions');
                  setIsFormOpen(true);
                }}
                className="bg-[#D4AF37] hover:bg-[#113a60] text-white gap-2"
              >
                <Plus className="w-4 h-4" />
                Nova Promoção
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total de Promoções</p>
                    <p className="text-2xl font-bold text-[#8B3A3A]">{promotions.length}</p>
                  </div>
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
                    <Plane className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Promoções Ativas</p>
                    <p className="text-2xl font-bold text-green-600">{promotions.filter(p => p.is_active).length}</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Em Destaque</p>
                    <p className="text-2xl font-bold text-amber-600">{promotions.filter(p => p.is_featured).length}</p>
                  </div>
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Star className="w-5 h-5 text-amber-600 fill-current" />
                  </div>
                </div>
              </div>
            </div>

            {/* Promotions Table */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#8B3A3A] text-white">
                    <tr>
                      <th className="text-left p-4 font-medium">Destino</th>
                      <th className="text-left p-4 font-medium hidden md:table-cell">Companhia</th>
                      <th className="text-left p-4 font-medium">Preço</th>
                      <th className="text-left p-4 font-medium hidden lg:table-cell">Parcelas</th>
                      <th className="text-center p-4 font-medium">Destaque</th>
                      <th className="text-center p-4 font-medium">Status</th>
                      <th className="text-right p-4 font-medium">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {promotions.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center p-8 text-gray-500">
                          <div className="flex flex-col items-center gap-2">
                            <Plane className="w-12 h-12 text-gray-300" />
                            <p>Nenhuma promoção cadastrada</p>
                            <Button
                              onClick={() => {
                                setEditingPromotion(null);
                                setFormData(initialPromotion);
                                setIsFormOpen(true);
                              }}
                              className="mt-4 bg-[#D4AF37] hover:bg-[#113a60] text-white"
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Criar primeira promoção
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      promotions.map((promotion) => (
                        <tr key={promotion.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-lg overflow-hidden hidden sm:block relative">
                                <Image src={promotion.image_url} alt={promotion.destination} fill className="object-cover" />
                              </div>
                              <div>
                                <p className="font-semibold text-[#8B3A3A]">{promotion.destination}</p>
                                <p className="text-xs text-gray-500">{promotion.origin_city}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 hidden md:table-cell text-gray-600">{promotion.airline}</td>
                          <td className="p-4 font-semibold text-[#D4AF37]">{formatCurrency(promotion.price_cash)}</td>
                          <td className="p-4 hidden lg:table-cell text-gray-600">{promotion.installments}x</td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleToggleFeatured(promotion.id!, promotion.is_featured)}
                              className={`p-2 rounded-lg transition-all ${
                                promotion.is_featured ? 'bg-amber-100 text-amber-600 hover:bg-amber-200' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                              }`}
                            >
                              <Star className={`w-5 h-5 ${promotion.is_featured ? 'fill-current' : ''}`} />
                            </button>
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleTogglePromotionActive(promotion.id!, promotion.is_active)}
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                                promotion.is_active ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-red-100 text-red-600 hover:bg-red-200'
                              }`}
                            >
                              {promotion.is_active ? 'Ativo' : 'Inativo'}
                            </button>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => handleEditPromotion(promotion)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                <Edit className="w-5 h-5" />
                              </button>
                              <button onClick={() => handleDeletePromotion(promotion.id!)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* === DESTINATIONS TAB === */}
        {activeTab === 'destinations' && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#8B3A3A]">Gerenciar Destinos</h1>
                <p className="text-gray-600 text-sm mt-1">Adicione, edite e remova destinos populares</p>
              </div>
              <Button
                onClick={() => {
                  setEditingDestination(null);
                  setEditingPromotion(null);
                  setDestFormData(initialDestination);
                  setIsFormOpen(true);
                }}
                className="bg-[#D4AF37] hover:bg-[#113a60] text-white gap-2"
              >
                <Plus className="w-4 h-4" />
                Novo Destino
              </Button>
            </div>

            {/* Destinations Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total de Destinos</p>
                    <p className="text-2xl font-bold text-[#8B3A3A]">{destinations.length}</p>
                  </div>
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
                    <Globe className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Destinos Ativos</p>
                    <p className="text-2xl font-bold text-green-600">{destinations.filter(d => d.is_active).length}</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Destinations Grid */}
            {destinations.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <Globe className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">Nenhum destino cadastrado</p>
                <Button
                  onClick={() => {
                    setEditingDestination(null);
                    setDestFormData(initialDestination);
                    setIsFormOpen(true);
                  }}
                  className="bg-[#D4AF37] hover:bg-[#113a60] text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Criar primeiro destino
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {destinations.map((destination) => (
                  <div key={destination.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={destination.image_url}
                        alt={destination.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-3 left-4">
                        <h3 className="text-lg font-bold text-white">{destination.name}</h3>
                      </div>
                      <div className="absolute top-3 right-3">
                        <button
                          onClick={() => handleToggleDestinationActive(destination.id!, destination.is_active)}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                            destination.is_active ? 'bg-green-500/90 text-white' : 'bg-red-500/90 text-white'
                          }`}
                        >
                          {destination.is_active ? 'Ativo' : 'Inativo'}
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      {destination.description && (
                        <p className="text-gray-600 text-sm mb-4">{destination.description}</p>
                      )}
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditDestination(destination)}
                          className="gap-1"
                        >
                          <Edit className="w-4 h-4" />
                          Editar
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteDestination(destination.id!)}
                          className="gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                          Excluir
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* === SITE TEXTS TAB === */}
        {activeTab === 'texts' && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#8B3A3A]">Textos do Site</h1>
                <p className="text-gray-600 text-sm mt-1">Edite as frases e textos exibidos no site público</p>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setTextFilterCategory('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  textFilterCategory === 'all'
                    ? 'bg-[#8B3A3A] text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                Todos
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setTextFilterCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    textFilterCategory === cat
                      ? 'bg-[#8B3A3A] text-white'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {categoryLabels[cat] || cat}
                </button>
              ))}
            </div>

            {/* Texts List */}
            {editingText ? (
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#8B3A3A]">{editingText.label}</h3>
                    <p className="text-xs text-gray-400 mt-1">Chave: {editingText.key} | Categoria: {categoryLabels[editingText.category] || editingText.category}</p>
                  </div>
                  <button onClick={handleCancelEditText} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                <textarea
                  value={textFormValue}
                  onChange={(e) => setTextFormValue(e.target.value)}
                  rows={3}
                  className="w-full p-4 border border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent resize-none"
                  placeholder="Digite o texto..."
                />
                <div className="flex gap-3 mt-4">
                  <Button variant="outline" onClick={handleCancelEditText} className="flex-1">Cancelar</Button>
                  <Button onClick={handleSaveText} disabled={loading} className="flex-1 bg-[#D4AF37] hover:bg-[#8B3A3A] text-white gap-2">
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Salvar
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : null}

            <div className="space-y-3">
              {filteredTexts.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                  <Type className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum texto encontrado</p>
                </div>
              ) : (
                filteredTexts.map((text) => (
                  <div
                    key={text.id}
                    className={`bg-white rounded-xl shadow-sm border transition-all hover:shadow-md ${
                      editingText?.id === text.id ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20' : 'border-gray-100'
                    }`}
                  >
                    <div className="p-4 flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] font-medium">
                            {categoryLabels[text.category] || text.category}
                          </span>
                          <span className="text-xs text-gray-400">{text.key}</span>
                        </div>
                        <p className="font-medium text-[#8B3A3A] text-sm mb-1">{text.label}</p>
                        <p className="text-gray-700 text-sm break-words">{text.value}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditText(text)}
                        className="gap-1 shrink-0"
                      >
                        <Edit className="w-4 h-4" />
                        Editar
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* === FORM MODAL === */}
        {isFormOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">
              <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#8B3A3A]">
                  {editingPromotion
                    ? 'Editar Promoção'
                    : editingDestination
                    ? 'Editar Destino'
                    : activeTab === 'promotions'
                    ? 'Nova Promoção'
                    : 'Novo Destino'}
                </h2>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Promotion Form */}
              {activeTab === 'promotions' && (
                <form onSubmit={handlePromotionSubmit} className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#D4AF37]" />
                        Cidade de Origem *
                      </Label>
                      <Input
                        value={formData.origin_city}
                        onChange={(e) => setFormData({ ...formData, origin_city: e.target.value })}
                        placeholder="Ex: São Paulo"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#D4AF37]" />
                        Destino *
                      </Label>
                      <Input
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        placeholder="Ex: Rio de Janeiro"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Plane className="w-4 h-4 text-[#D4AF37]" />
                      Companhia Aérea *
                    </Label>
                    <Input
                      value={formData.airline}
                      onChange={(e) => setFormData({ ...formData, airline: e.target.value })}
                      placeholder="Ex: LATAM Airlines"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                      URL da Imagem *
                    </Label>
                    <Input
                      type="url"
                      value={formData.image_url}
                      onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                      placeholder="https://images.pexels.com/..."
                      required
                    />
                    {formData.image_url && (
                      <div className="mt-2 relative h-40 rounded-lg overflow-hidden">
                        <Image src={formData.image_url} alt="Preview" fill className="object-cover" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Luggage className="w-4 h-4 text-[#D4AF37]" />
                      Bagagem Incluída *
                    </Label>
                    <Input
                      value={formData.baggage_included}
                      onChange={(e) => setFormData({ ...formData, baggage_included: e.target.value })}
                      placeholder="Ex: Bagagem de mão + 23kg despachada"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-[#D4AF37]" />
                        Valor à Vista (centavos) *
                      </Label>
                      <Input
                        type="number"
                        value={formData.price_cash}
                        onChange={(e) => setFormData({ ...formData, price_cash: Number(e.target.value) })}
                        placeholder="Ex: 49990 (R$ 499,90)"
                        required
                      />
                      <p className="text-xs text-gray-500">Preview: {formatCurrency(formData.price_cash || 0)}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#D4AF37]" />
                        Número de Parcelas *
                      </Label>
                      <Input
                        type="number"
                        min="1"
                        max="12"
                        value={formData.installments}
                        onChange={(e) => setFormData({ ...formData, installments: Number(e.target.value) })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D4AF37]" />
                      Datas Disponíveis
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                        placeholder="Ex: 15 Jan"
                        onKeyPress={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddDate(); } }}
                      />
                      <Button type="button" onClick={handleAddDate} variant="outline">Adicionar</Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.available_dates.map((date, index) => (
                        <Badge
                          key={index}
                          className="bg-[#D4AF37]/10 text-[#D4AF37] border-0 gap-1 cursor-pointer hover:bg-red-100 hover:text-red-600"
                          onClick={() => handleRemoveDate(index)}
                        >
                          {date}
                          <X className="w-3 h-3" />
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <LinkIcon className="w-4 h-4 text-[#D4AF37]" />
                      Link de Reserva *
                    </Label>
                    <Input
                      type="url"
                      value={formData.reservation_link}
                      onChange={(e) => setFormData({ ...formData, reservation_link: e.target.value })}
                      placeholder="https://..."
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} className="w-5 h-5 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]" />
                      <span className="font-medium text-[#8B3A3A] flex items-center gap-2">
                        <Star className="w-4 h-4 text-[#D4AF37]" /> Destacar oferta
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} className="w-5 h-5 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]" />
                      <span className="font-medium text-[#8B3A3A]">Promoção ativa</span>
                    </label>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-100">
                    <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)} className="flex-1">Cancelar</Button>
                    <Button type="submit" disabled={loading} className="flex-1 bg-[#D4AF37] hover:bg-[#113a60] text-white gap-2">
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          {editingPromotion ? 'Atualizar' : 'Criar'}
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}

              {/* Destination Form */}
              {activeTab === 'destinations' && (
                <form onSubmit={handleDestinationSubmit} className="p-6 space-y-6">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#D4AF37]" />
                      Nome do Destino *
                    </Label>
                    <Input
                      value={destFormData.name}
                      onChange={(e) => setDestFormData({ ...destFormData, name: e.target.value })}
                      placeholder="Ex: Rio de Janeiro"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                      URL da Imagem *
                    </Label>
                    <Input
                      type="url"
                      value={destFormData.image_url}
                      onChange={(e) => setDestFormData({ ...destFormData, image_url: e.target.value })}
                      placeholder="https://images.pexels.com/..."
                      required
                    />
                    {destFormData.image_url && (
                      <div className="mt-2 relative h-48 rounded-lg overflow-hidden">
                        <Image src={destFormData.image_url} alt="Preview" fill className="object-cover" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#D4AF37]" />
                      Frase / Descrição
                    </Label>
                    <Input
                      value={destFormData.description}
                      onChange={(e) => setDestFormData({ ...destFormData, description: e.target.value })}
                      placeholder="Ex: Praias paradisíacas e Cristo Redentor"
                    />
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={destFormData.is_active} onChange={(e) => setDestFormData({ ...destFormData, is_active: e.target.checked })} className="w-5 h-5 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]" />
                    <span className="font-medium text-[#8B3A3A]">Destino ativo</span>
                  </label>

                  <div className="flex gap-3 pt-4 border-t border-gray-100">
                    <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)} className="flex-1">Cancelar</Button>
                    <Button type="submit" disabled={loading} className="flex-1 bg-[#D4AF37] hover:bg-[#113a60] text-white gap-2">
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          {editingDestination ? 'Atualizar' : 'Criar'}
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
