import { createClient } from '@supabase/supabase-js';

type SupabaseClientType = ReturnType<typeof createClient>;

let _client: SupabaseClientType | undefined;

function getClient(): SupabaseClientType {
  if (!_client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    _client = createClient(url, key);
  }
  return _client;
}

export const supabase = new Proxy({} as any, {
  get(_target, prop) {
    const client = getClient();
    const value = (client as any)[prop as string];
    return typeof value === 'function' ? (value as (...args: unknown[]) => unknown).bind(client) : value;
  },
});

export type Promotion = {
  id: string;
  destination: string;
  origin_city: string;
  image_url: string;
  airline: string;
  baggage_included: string;
  price_cash: number;
  installments: number;
  available_dates: string[];
  reservation_link: string;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type Destination = {
  id: string;
  name: string;
  image_url: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};
