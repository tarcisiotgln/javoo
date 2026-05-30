"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export interface SiteText {
  id: string;
  key: string;
  value: string;
  label: string;
  category: string;
  created_at: string;
  updated_at: string;
}

export function useSiteTexts() {
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTexts();
  }, []);

  const loadTexts = async () => {
    try {
      const { data, error } = await supabase
        .from('site_texts')
        .select('*')
        .order('category', { ascending: true });

      if (error) throw error;

      const map: Record<string, string> = {};
      (data || []).forEach((t: SiteText) => {
        map[t.key] = t.value;
      });
      setTexts(map);
    } catch {
      setTexts({});
    } finally {
      setLoading(false);
    }
  };

  const t = (key: string, fallback: string): string => {
    return texts[key] ?? fallback;
  };

  return { texts, t, loading, reload: loadTexts };
}
