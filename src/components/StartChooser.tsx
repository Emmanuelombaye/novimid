"use client";

import { useState } from "react";
import { familyArt, type Family } from "@/lib/offers";
import { familyCopy } from "@/lib/familyCopy";
import { ProductArt } from "./catalog/ProductArt";
import { Price } from "./catalog/Price";
import { IntakeLink } from "./IntakeLink";

/** Two quick choices — medication, then option — then the product's own VCO intake. */
export function StartChooser({ families }: { families: Family[] }) {
  const [familyKey, setFamilyKey] = useState(families.length === 1 ? families[0].key : "");
  const family = families.find((f) => f.key === familyKey);
  const [slug, setSlug] = useState("");
  const offer = family?.variants.find((v) => v.slug === slug) ?? (family?.variants.length === 1 ? family.variants[0] : undefined);

  return (
    <div className="mx-auto max-w-4xl">
      <ol className="mb-8 flex items-center justify-center gap-3 text-[12px] tracking-[0.12em] uppercase">
        {["Medication", "Option", "Intake"].map((s, i) => {
          const done = (i === 0 && family) || (i === 1 && offer);
          const active = (i === 0 && !family) || (i === 1 && family && !offer) || (i === 2 && offer);
          return (
            <li key={s} className="flex items-center gap-3">
              <span className={active ? "text-midnight" : done ? "text-sage" : "text-fog"}>
                {i + 1}. {s}
              </span>
              {i < 2 ? <span className="h-px w-6 bg-mist" aria-hidden /> : null}
            </li>
          );
        })}
      </ol>

      <h2 className="text-[13px] text-forest">1 · Choose your medication</h2>
      <div className={`mt-3 grid gap-3 ${families.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {families.map((f) => {
          const on = f.key === familyKey;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFamilyKey(f.key);
                setSlug("");
              }}
              aria-pressed={on}
              className={`flex items-center gap-4 rounded-[20px] border bg-white p-3 text-left transition-colors ${
                on ? "border-midnight" : "border-mist hover:border-sage"
              }`}
            >
              <ProductArt src={familyArt(f, f.variants[0].imageUrl)} alt="" className="h-24 w-24 shrink-0 !rounded-[14px]" />
              <span className="min-w-0">
                <span className="block text-[1.15rem] font-normal text-midnight">{f.name}</span>
                <span className="block text-[13px] text-sage">{familyCopy[f.key]?.tagline ?? f.categoryName}</span>
                <span className="mt-1 block text-[13px] text-forest">
                  {f.variants.length > 1 ? `${f.variants.length} options · ` : ""}from{" "}
                  <Price offer={f.variants[0]} />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {family && family.variants.length > 1 ? (
        <>
          <h2 className="mt-8 text-[13px] text-forest">2 · Choose your {family.name} option</h2>
          <div className="mt-3 grid gap-2.5">
            {family.variants.map((v) => {
              const on = v.slug === offer?.slug;
              return (
                <button
                  key={v.slug}
                  type="button"
                  onClick={() => setSlug(v.slug)}
                  aria-pressed={on}
                  className={`flex items-center justify-between gap-4 rounded-[16px] border bg-white px-5 py-4 text-left transition-colors ${
                    on ? "border-midnight" : "border-mist hover:border-sage"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`grid h-5 w-5 place-items-center rounded-full border ${on ? "border-midnight" : "border-fog"}`} aria-hidden>
                      {on ? <span className="h-2.5 w-2.5 rounded-full bg-midnight" /> : null}
                    </span>
                    <span className="text-[15px] text-midnight">{v.label}</span>
                  </span>
                  <Price offer={v} className="text-[14px]" />
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      <div className="mt-8 rounded-[20px] border-[0.5px] border-mist bg-white p-5 sm:p-6">
        {offer ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[15px] text-midnight">{offer.name}</p>
              <Price offer={offer} className="text-[14px]" />
              <p className="mt-1 text-[12px] text-forest">Card held at intake · charged only if prescribed</p>
            </div>
            <IntakeLink
              offer={offer}
              className="inline-flex h-13 items-center justify-center rounded-full bg-midnight px-8 text-[15px] text-white transition-colors hover:bg-sage"
            >
              Continue to secure intake →
            </IntakeLink>
          </div>
        ) : (
          <p className="text-center text-[14px] text-forest">
            {family ? "Choose an option to continue." : "Choose a medication to see your options."}
          </p>
        )}
      </div>
    </div>
  );
}
