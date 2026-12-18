// lib/vco.ts — server only. Reads Novimid's products from the VCO storefront API
// (see the VCO Brand Website Guide). Nothing about a product is hard-coded in the site.
import "server-only";
import { buildFamilies, toOffer, toneFor, type Family, type Offer, type ProgramTone } from "./offers";

const BASE = process.env.VCO_API_BASE ?? "https://portal.virtualclinicos.com";
export const VCO_TAG = "vco-products";

export interface VcoProduct {
  id: string; slug: string; sku: string; name: string; price: number;
  short_description: string | null; description: string | null;
  image_url: string | null; images: string[];
  category: string | null; category_name: string | null;
  requires_video_consult: boolean;
  supply: { days: number | null; months: number | null; units_per_fill: number | null } | null;
  seo: { title: string; description: string | null; image: string | null };
  intake_url: string | null;
}

async function vco<T>(path: string): Promise<T | null> {
  const key = process.env.VCO_STOREFRONT_KEY;
  if (!key) throw new Error("VCO_STOREFRONT_KEY is not set");
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${key}` },
    // Cached + tagged: /api/vco-webhook refreshes it when a product changes.
    // The hourly re-read is only a safety net for a missed message; the site never polls.
    next: { tags: [VCO_TAG], revalidate: 3600 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`VCO ${path} answered ${res.status}`);
  return res.json();
}

export async function listProducts(): Promise<VcoProduct[]> {
  return (await vco<{ products: VcoProduct[] }>("/api/commerce/v1/products"))?.products ?? [];
}

export async function getProduct(slug: string): Promise<VcoProduct | null> {
  return (await vco<{ product: VcoProduct }>(`/api/commerce/v1/products/${encodeURIComponent(slug)}`))?.product ?? null;
}

export async function listCategories(): Promise<{ name: string; slug: string }[]> {
  return (await vco<{ categories: { name: string; slug: string }[] }>("/api/commerce/v1/categories"))?.categories ?? [];
}

export type Catalog = {
  /** Every listed product, in VCO order (newest first). */
  all: Offer[];
  /** Products grouped by medication, each with its options. */
  families: Family[];
  /** Category names that have at least one product, in first-seen order. */
  categories: string[];
  /** The first listed product for each designed program tone. */
  byTone: Partial<Record<ProgramTone, Offer>>;
};

/** The catalog shaped for the site's components (plain, serialisable data). */
export async function getCatalog(): Promise<Catalog> {
  const all = (await listProducts()).map(toOffer);
  const families = buildFamilies(all);
  const categories = [...new Set(families.map((f) => f.categoryName))];
  const byTone: Partial<Record<ProgramTone, Offer>> = {};
  for (const offer of all) if (offer.tone && !byTone[offer.tone]) byTone[offer.tone] = offer;
  return { all, families, categories, byTone };
}

export { toneFor };
