import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Helper to validate URL
const getValidUrl = (url: string | undefined): string => {
  if (!url || typeof url !== 'string' || !url.startsWith('http')) {
    return 'https://placeholder-project.supabase.co';
  }
  try {
    new URL(url);
    return url;
  } catch {
    return 'https://placeholder-project.supabase.co';
  }
};

const finalUrl = getValidUrl(supabaseUrl);
const finalKey = supabaseAnonKey || 'placeholder-key';

export const supabase = createClient(finalUrl, finalKey);

// Helper to check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return (
    supabaseUrl && 
    supabaseUrl.startsWith('http') && 
    supabaseUrl !== 'https://placeholder-project.supabase.co' &&
    supabaseAnonKey &&
    supabaseAnonKey !== 'placeholder-key'
  );
};

// Helper to check if user is admin or staff
export const getUserRole = async (userId: string) => {
  if (!isSupabaseConfigured()) return null;
  
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .single();
  
  if (error) return null;
  return data.role;
};
