// lib/offers.ts — the shape of a VCO product as the site's (client and server) components use it.
// Safe to import from client components: no keys, no fetching.
import type { VcoProduct } from "./vco";

/** Designed program tabs. Hand-written marketing copy for these lives in
 *  treatmentsExplore.ts / treatments.ts / TreatmentsView.tsx and is shown only
 *  when VCO lists a matching product. */
export type ProgramTone = "semaglutide" | "tirzepatide";

export type Offer = {
  slug: string;
  name: string;
  price: number;
  shortDescription: string | null;
  description: string | null;
  imageUrl: string | null;
  categoryName: string | null;
  supplyLabel: string | null;
  video: boolean;
  /** Exactly as returned by VCO. null = intake not ready: show "Coming soon". */
  intakeUrl: string | null;
  tone: ProgramTone | null;
};

/** Which designed tab (if any) a product's marketing copy belongs to, keyed by slug/name. */
export function toneFor(p: { slug: string; name: string }): ProgramTone | null {
  const key = `${p.slug} ${p.name}`.toLowerCase();
  if (key.includes("tirzepatide")) return "tirzepatide";
  if (key.includes("semaglutide")) return "semaglutide";
  return null;
}

export function supplyLabel(supply: VcoProduct["supply"]): string | null {
  if (!supply) return null;
  if (supply.months) return `${supply.months}-month supply`;
  if (supply.days) return `${supply.days}-day supply`;
  return null;
}

export function toOffer(p: VcoProduct): Offer {
  return {
    slug: p.slug,
    name: p.name,
    price: p.price,
    shortDescription: p.short_description,
    description: p.description,
    imageUrl: p.image_url ?? p.images?.[0] ?? null,
    categoryName: p.category_name,
    supplyLabel: supplyLabel(p.supply),
    video: p.requires_video_consult,
    intakeUrl: p.intake_url,
    tone: toneFor(p),
  };
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price);
}

/** Local illustrative vial art for the designed programs; otherwise the VCO image. */
export function offerImage(offer: Offer): string | null {
  if (offer.tone === "semaglutide") return "/images/card-vial-semaglutide.png";
  if (offer.tone === "tirzepatide") return "/images/card-vial-tirzepatide.png";
  return offer.imageUrl;
}

/* ───────────── Medication families ─────────────
 * Products that share a medication (e.g. "Semaglutide" and "Semaglutide 2mg + B12") are shown
 * together as one program with selectable options. Any new VCO product joins its family
 * automatically (by the first word of its name), or becomes its own program. */

export type Family = {
  key: string;
  /** Program name: the medication, or the product name when it has a single option. */
  name: string;
  categoryName: string;
  tone: ProgramTone | null;
  /** Cheapest first. Every option is its own VCO product with its own page and intake. */
  variants: (Offer & { label: string })[];
  fromPrice: number;
};

function familyKey(o: Offer): string {
  return (o.name.trim().split(/\s+/)[0] ?? o.slug).toLowerCase().replace(/[^a-z0-9+]/g, "");
}

function titleCase(s: string): string {
  return s.replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

/** "Semaglutide 2mg + B12" in the Semaglutide family -> "2mg + B12". Falls back to the slug
 *  ("semaglutide-1mg-b12-565d2409" -> "1mg + B12") when the name carries no detail. */
export function variantLabel(o: Offer, key: string): string {
  const fromName = o.name.trim().split(/\s+/).slice(1).join(" ").trim();
  if (fromName) return fromName;
  const parts = o.slug
    .split("-")
    .filter((t) => t && t.toLowerCase() !== key && !/^[0-9a-f]{8}$/.test(t))
    .map((t) => (/^\d+(\.\d+)?(mg|mcg|ml|iu)$/i.test(t) ? t.toLowerCase() : t.toLowerCase() === "b12" ? "+ B12" : titleCase(t)));
  return parts.join(" ").replace(/^\+\s*/, "") || "Standard";
}

export function buildFamilies(offers: Offer[]): Family[] {
  const map = new Map<string, Offer[]>();
  for (const o of offers) {
    const k = familyKey(o);
    map.set(k, [...(map.get(k) ?? []), o]);
  }
  const families = [...map.entries()].map(([key, list]) => {
    const variants = [...list]
      .sort((a, b) => a.price - b.price)
      .map((o) => ({ ...o, label: list.length > 1 ? variantLabel(o, key) : o.name }));
    return {
      key,
      name: list.length > 1 ? titleCase(key) : list[0].name,
      categoryName: list[0].categoryName ?? "Programs",
      tone: list[0].tone,
      variants,
      fromPrice: variants[0].price,
    };
  });
  return families.sort((a, b) => a.fromPrice - b.fromPrice);
}

/** "/ month" style suffix for a price, from the product's supply. */
export function priceSuffix(o: Pick<Offer, "supplyLabel">): string {
  if (!o.supplyLabel) return "";
  if (o.supplyLabel === "1-month supply") return "/ month";
  return `· ${o.supplyLabel}`;
}

/** Cut-out product art for known medications; otherwise the VCO product image. */
export function familyArt(f: Pick<Family, "tone">, fallback: string | null): string | null {
  if (f.tone === "semaglutide") return "/images/vial-sema-lg2.png";
  if (f.tone === "tirzepatide") return "/images/vial-tirz-sm2.png";
  return fallback;
}
