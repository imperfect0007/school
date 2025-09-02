import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://rsllcsqmzeolztaijkhd.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzbGxjc3FtemVvbHp0YWlqa2hkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4MTIxMDQsImV4cCI6MjA3MjM4ODEwNH0.6XXgmb9bKxeQcqGvD79iMewKupRZY7vw3WxT4Eyw-wI';

export const supabase = createClient(supabaseUrl, supabaseKey);

export const SCHOOLS_TABLE = 'schools';

export interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: number;
  image?: string;
  email_id: string;
  created_at?: string;
  updated_at?: string;
}

export async function initDatabase() {
  if (!supabase) {
    throw new Error('Supabase client not initialized - check environment variables');
  }
  
  try {
    const { data, error } = await supabase
      .from(SCHOOLS_TABLE)
      .select('id')
      .limit(1);

    if (error && error.code === 'PGRST116') {
      console.log('Schools table does not exist. Please create it in Supabase dashboard.');
    } else if (error) {
      console.error('Error checking table:', error);
      throw error;
    } else {
      console.log('Schools table exists and is accessible');
    }
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

export function isSupabaseConfigured(): boolean {
  return true;
}
