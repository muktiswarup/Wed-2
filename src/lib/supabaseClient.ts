import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, anonKey);

export interface RsvpRow {
  guest_name: string;
  guest_count: number;
  attending: boolean;
  message: string | null;
}
