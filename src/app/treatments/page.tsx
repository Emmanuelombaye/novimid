import type { Metadata } from "next";
import { CompareTable } from "@/components/catalog/CompareTable";
import { Disclosure } from "@/components/catalog/Disclosure";
import { FamilyCard } from "@/components/catalog/FamilyCard";
import { getCatalog } from "@/lib/vco";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Compare Novimid weight-management programs and options, with prices shown up front. Every program is reviewed by a licensed clinician; completing intake does not guarantee a prescription.",
  alternates: { canonical: "/treatments" },
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function TreatmentsPage() {
  const { families, categories } = await getCatalog();

  return (
    <>
      <section className="bg-white">
        <div className="shell pt-10 pb-10 sm:pt-16 sm:pb-14">
          <p className="label-caps">Treatments</p>
          <h1 className="mt-4 max-w-[18ch] font-[family-name:var(--font-dm-serif)] text-[clamp(2.4rem,5.6vw,4rem)] leading-[1.04] tracking-[-0.025em] text-midnight">
            Every program, <span className="text-sage">side by side.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[16px] font-light leading-relaxed text-forest">
            Pick a medication, then the option that fits. A licensed clinician reviews every intake —
            your card is held at intake and charged only if treatment is prescribed.
          </p>

          {categories.length > 1 ? (
            <nav className="mt-8 flex flex-wrap gap-2" aria-label="Categories">
              {categories.map((c) => (
                <a
                  key={c}
                  href={`#${slugify(c)}`}
                  className="rounded-full border-[0.5px] border-mist bg-cloud px-4 py-2 text-[13px] text-midnight hover:border-sage"
                >
                  {c}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </section>

      {families.length ? (
        categories.map((cat) => {
          const list = families.filter((f) => f.categoryName === cat);
          return (
            <section key={cat} id={slugify(cat)} className="scroll-mt-20 border-t-[0.5px] border-mist bg-cloud">
              <div className="shell py-12 sm:py-16">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-light tracking-[-0.02em] text-midnight">{cat}</h2>
                  <p className="text-[13px] text-forest">
                    {list.length} {list.length === 1 ? "program" : "programs"} ·{" "}
                    {list.reduce((n, f) => n + f.variants.length, 0)} options
                  </p>
                </div>
                <div className={`mt-8 grid gap-5 sm:gap-6 md:grid-cols-2 ${list.length >= 3 ? "xl:grid-cols-3" : ""}`}>
                  {list.map((f, i) => (
                    <FamilyCard key={f.key} family={f} eager={i < 2} />
                  ))}
                </div>
              </div>
            </section>
          );
        })
      ) : (
        <section className="border-t-[0.5px] border-mist bg-cloud py-16 text-center">
          <p className="text-[15px] font-light text-forest">New programs are coming soon.</p>
        </section>
      )}

      {families.length ? (
        <section className="bg-white">
          <div className="shell py-14 sm:py-20">
            <p className="label-caps">Compare</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.6vw,2.5rem)] font-light tracking-[-0.03em] text-midnight">
              All options at a glance
            </h2>
            <div className="mt-8">
              <CompareTable families={families} />
            </div>
          </div>
        </section>
      ) : null}

      <Disclosure />
    </>
  );
}
