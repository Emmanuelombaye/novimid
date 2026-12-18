import Link from "next/link";
import { familyArt, formatPrice, type Family } from "@/lib/offers";
import { familyCopy, genericHighlights } from "@/lib/familyCopy";
import { ProductArt } from "./ProductArt";
import { Price } from "./Price";

/** One medication program with all of its options (each option is its own VCO product). */
export function FamilyCard({ family, eager = false }: { family: Family; eager?: boolean }) {
  const copy = familyCopy[family.key];
  const first = family.variants[0];
  const blurb = copy?.blurb ?? first.shortDescription ?? "";
  const highlights = copy?.highlights ?? genericHighlights;
  const multi = family.variants.length > 1;

  return (
    <article className="group flex h-full flex-col rounded-[24px] border-[0.5px] border-mist bg-white p-3 transition-shadow duration-300 hover:shadow-[0_18px_50px_-30px_rgba(44,58,53,0.45)] sm:p-4">
      <Link href={`/treatments/${first.slug}`} aria-label={`${family.name} program`}>
        <ProductArt
          src={familyArt(family, first.imageUrl)}
          alt={`${family.name} — illustrative product image`}
          className="aspect-[4/3] w-full"
          eager={eager}
        />
      </Link>

      <div className="flex flex-1 flex-col px-2 pt-5 pb-2 sm:px-3">
        <div className="flex items-center justify-between gap-3">
          <p className="label-caps">{family.categoryName}</p>
          <p className="text-[13px] text-forest">
            From <span className="font-normal text-midnight">{formatPrice(family.fromPrice)}</span>
          </p>
        </div>
        <h3 className="mt-2 text-[1.6rem] font-light leading-tight tracking-[-0.02em] text-midnight sm:text-[1.75rem]">
          {family.name}
        </h3>
        {copy?.tagline ? <p className="mt-1 text-[14px] text-sage">{copy.tagline}</p> : null}
        <p className="mt-3 text-[14px] font-light leading-relaxed text-forest sm:text-[15px]">{blurb}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {highlights.map((h) => (
            <li key={h} className="rounded-full border-[0.5px] border-mist bg-cloud px-2.5 py-1 text-[12px] text-forest">
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex-1">
          {multi ? <p className="mb-2 text-[12px] tracking-[0.08em] text-fog uppercase">Options</p> : null}
          <ul className="divide-y-[0.5px] divide-mist rounded-[14px] border-[0.5px] border-mist">
            {family.variants.map((v) => (
              <li key={v.slug}>
                <Link
                  href={`/treatments/${v.slug}`}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-[14px] transition-colors hover:bg-cloud"
                >
                  <span className="text-midnight">{multi ? v.label : "Program"}</span>
                  <span className="flex items-center gap-2">
                    <Price offer={v} className="text-[14px]" />
                    <span aria-hidden className="text-sage transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/treatments/${first.slug}`}
          className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-midnight px-6 text-[14px] font-normal text-white transition-colors hover:bg-sage"
        >
          {multi ? `Choose your ${family.name} option` : `View ${family.name}`}
        </Link>
      </div>
    </article>
  );
}
