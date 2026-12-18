/**
 * URL canônica do site (produção ou preview).
 * Defina NEXT_PUBLIC_SITE_URL na Vercel / .env.local (ex.: https://clareia-eight.vercel.app).
 */
export function getPublicSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (raw && /^https?:\/\//i.test(raw.trim())) {
    return raw.trim().replace(/\/$/, "");
  }
  return "https://clareia-eight.vercel.app";
}
