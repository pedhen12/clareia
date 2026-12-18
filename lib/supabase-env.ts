/**
 * Variáveis públicas do Supabase com fallback de build.
 *
 * `createClient` lança "supabaseUrl is required" quando recebe undefined, e o
 * Next importa esses módulos durante o `next build` (pré-render). Sem o
 * fallback, qualquer build sem .env.local (CI, preview) quebra.
 * Em runtime, se as variáveis não existirem, as requisições falham e as telas
 * usam o fallback em localStorage que o app já implementa.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "public-anon-key";

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
