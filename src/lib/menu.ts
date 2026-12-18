import type { Family } from "./offers";
import { familyArt, formatPrice } from "./offers";

/** Compact program list for the header menu and footer (serialisable for client components). */
export type MenuProgram = { name: string; href: string; from: string; category: string; art: string | null; options: number };

export function toMenu(families: Family[]): MenuProgram[] {
  return families.map((f) => ({
    name: f.name,
    href: `/treatments/${f.variants[0].slug}`,
    from: formatPrice(f.fromPrice),
    category: f.categoryName,
    art: familyArt(f, f.variants[0].imageUrl),
    options: f.variants.length,
  }));
}
