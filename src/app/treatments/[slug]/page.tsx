import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclosure } from "@/components/catalog/Disclosure";
import { FamilyCard } from "@/components/catalog/FamilyCard";
import { Price } from "@/components/catalog/Price";
import { ProductArt } from "@/components/catalog/ProductArt";
import { FaqAccordion } from "@/components/FaqAccordion";
import { IntakeLink } from "@/components/IntakeLink";
import { familyCopy, genericHighlights } from "@/lib/familyCopy";
import { familyArt, toOffer } from "@/lib/offers";
import { treatmentCategories } from "@/lib/treatments";
import { getCatalog, getProduct, listProducts } from "@/lib/vco";

type Params = { params: Promise<{ slug: string }> };

// One page per product VCO lists on the website; anything else 404s.
export async function generateStaticParams() {
  return (await listProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.seo.title,
    description: product.seo.description ?? undefined,
    alternates: { canonical: `/treatments/${product.slug}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description ?? undefined,
      images: product.seo.image ? [product.seo.image] : [],
    },
  };
}

const assurances = [
  "Your card is held at intake — charged only if a clinician prescribes",
  "Reviewed by an independent U.S.-licensed clinician",
  "Filled by a licensed U.S. pharmacy partner when prescribed",
];

const steps = [
  { title: "Secure intake", body: "Medical questions and identity steps, online." },
  { title: "Clinician review", body: "A licensed clinician decides whether treatment fits." },
  { title: "Ships if prescribed", body: "Charged and shipped only once a prescription is written." },
];

export default async function TreatmentPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound(); // not sold any more: no page, never another drug

  const offer = toOffer(product);
  const { families } = await getCatalog();
  const family = families.find((f) => f.variants.some((v) => v.slug === offer.slug));
  const siblings = family?.variants ?? [];
  const others = families.filter((f) => f !== family);
  const copy = family ? familyCopy[family.key] : undefined;
  const content = offer.tone ? treatmentCategories.find((c) => c.id === offer.tone) : undefined;
  const highlights = copy?.highlights ?? genericHighlights;
  const art = family ? familyArt(family, offer.imageUrl) : offer.imageUrl;
  const paragraphs = (offer.description ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <section className="bg-white">
        <div className="shell pt-5 pb-14 sm:pt-8 md:pb-20">
          <nav className="text-[13px] text-forest/80" aria-label="Breadcrumb">
            <Link href="/treatments" className="hover:text-sage">Treatments</Link>
            <span className="mx-2 text-fog">/</span>
            <span className="text-midnight">{offer.name}</span>
          </nav>

          <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
            <div className="md:sticky md:top-24 md:self-start">
              <ProductArt src={art} alt={`${offer.name} — illustrative product image`} className="aspect-square w-full" eager size="lg" />
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {highlights.map((h) => (
                  <li key={h} className="rounded-full border-[0.5px] border-mist bg-cloud px-3 py-1.5 text-[12px] text-forest">
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-fog">Product imagery is illustrative.</p>
            </div>

            <div>
              <p className="label-caps">{offer.categoryName ?? "Program"}</p>
              <h1 className="mt-3 font-[family-name:var(--font-dm-serif)] text-[clamp(2.3rem,4.8vw,3.4rem)] leading-[1.04] tracking-[-0.02em] text-midnight">
                {offer.name}
              </h1>
              {copy?.tagline ? <p className="mt-2 text-[15px] text-sage">{copy.tagline}</p> : null}
              <p className="mt-4 text-[16px] font-light leading-relaxed text-forest">
                {offer.shortDescription ?? copy?.blurb ?? ""}
              </p>

              {siblings.length > 1 ? (
                <fieldset className="mt-8">
                  <legend className="text-[12px] tracking-[0.12em] text-sage-mid uppercase">Choose your option</legend>
                  <div className="mt-3 grid gap-2.5">
                    {siblings.map((v) => {
                      const on = v.slug === offer.slug;
                      return (
                        <Link
                          key={v.slug}
                          href={`/treatments/${v.slug}`}
                          aria-current={on ? "page" : undefined}
                          scroll={false}
                          className={`flex items-center justify-between gap-4 rounded-[16px] border px-5 py-4 transition-colors ${
                            on ? "border-midnight bg-cloud" : "border-mist hover:border-sage"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`grid h-5 w-5 place-items-center rounded-full border ${on ? "border-midnight" : "border-fog"}`}
                              aria-hidden
                            >
                              {on ? <span className="h-2.5 w-2.5 rounded-full bg-midnight" /> : null}
                            </span>
                            <span className="text-[15px] text-midnight">{v.label}</span>
                          </span>
                          <Price offer={v} className="text-[14px]" />
                        </Link>
                      );
                    })}
                  </div>
                </fieldset>
              ) : null}

              <div className="mt-8 rounded-[20px] border-[0.5px] border-mist bg-white p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[13px] text-forest">Price if prescribed</p>
                  <Price offer={offer} className="text-[22px]" />
                </div>
                {offer.supplyLabel || offer.video ? (
                  <p className="mt-1 text-right text-[13px] text-forest">
                    {[offer.supplyLabel, offer.video ? "Includes a video visit" : null].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
                <IntakeLink
                  offer={offer}
                  className="mt-5 flex h-14 w-full items-center justify-center rounded-full bg-midnight text-[16px] font-normal text-white transition-colors hover:bg-sage"
                >
                  Start secure intake
                </IntakeLink>
                <ul className="mt-5 space-y-2.5">
                  {assurances.map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-[13px] font-light leading-snug text-forest">
                      <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-sage-mist/60 text-sage" aria-hidden>
                        <svg viewBox="0 0 10 10" className="h-2 w-2" fill="none">
                          <path d="m2 5.2 1.9 1.8L8 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              <ol className="mt-8 grid gap-3 sm:grid-cols-3">
                {steps.map((s, i) => (
                  <li key={s.title} className="rounded-[16px] bg-cloud p-4">
                    <span className="font-[family-name:var(--font-dm-serif)] text-[1.4rem] leading-none text-sage-light">0{i + 1}</span>
                    <p className="mt-2 text-[14px] text-midnight">{s.title}</p>
                    <p className="mt-1 text-[12.5px] font-light leading-snug text-forest">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {paragraphs.length ? (
        <section className="border-t-[0.5px] border-mist bg-white py-12 sm:py-16">
          <div className="shell max-w-3xl">
            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-light tracking-[-0.02em] text-midnight">About {offer.name}</h2>
            <div className="mt-5 space-y-4 text-[15px] font-light leading-relaxed text-forest">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {content ? (
        <section className="border-t-[0.5px] border-mist bg-cloud">
          <div className="shell grid gap-12 py-14 sm:py-20 md:grid-cols-2 md:gap-16">
            <div>
              <p className="label-caps">The approach</p>
              <h2 className="mt-3 text-[clamp(1.6rem,3.2vw,2.2rem)] font-light leading-tight tracking-[-0.02em] text-midnight">
                {content.approachTitle}
              </h2>
              <p className="mt-4 text-[15px] font-light leading-relaxed text-forest">{content.approachBody}</p>
              <ul className="mt-6 space-y-3">
                {content.approachPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[14px] font-light leading-relaxed text-midnight">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-caps">What to expect</p>
              <h2 className="mt-3 text-[clamp(1.6rem,3.2vw,2.2rem)] font-light leading-tight tracking-[-0.02em] text-midnight">
                {content.timelineTitle}
              </h2>
              <ol className="mt-6 space-y-3">
                {content.timeline.map((t) => (
                  <li key={t.phase} className="rounded-[16px] border-[0.5px] border-mist bg-white p-5">
                    <p className="text-[14px] text-midnight">{t.phase}</p>
                    <p className="mt-1.5 text-[14px] font-light leading-relaxed text-forest">{t.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      ) : null}

      {content ? (
        <section className="border-t-[0.5px] border-mist bg-white">
          <div className="shell max-w-3xl py-14 sm:py-20">
            <p className="label-caps text-center">FAQ</p>
            <h2 className="mt-3 text-center text-[clamp(1.6rem,3.2vw,2.2rem)] font-light tracking-[-0.02em] text-midnight">
              Questions about {family?.name ?? offer.name}
            </h2>
            <FaqAccordion items={content.faqs} className="mt-8" />
          </div>
        </section>
      ) : null}

      {others.length ? (
        <section className="border-t-[0.5px] border-mist bg-cloud">
          <div className="shell py-14 sm:py-20">
            <h2 className="text-[clamp(1.6rem,3.2vw,2.2rem)] font-light tracking-[-0.02em] text-midnight">Other programs</h2>
            <div className={`mt-8 grid gap-5 sm:gap-6 md:grid-cols-2 ${others.length >= 3 ? "xl:grid-cols-3" : ""}`}>
              {others.map((f) => (
                <FamilyCard key={f.key} family={f} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Disclosure />

      {/* Mobile: keep the price and the CTA in reach */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-[0.5px] border-mist bg-white/95 px-4 pt-3 backdrop-blur md:hidden" style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-midnight">{offer.name}</p>
            <Price offer={offer} className="text-[13px]" />
          </div>
          <IntakeLink offer={offer} className="inline-flex h-11 items-center rounded-full bg-midnight px-5 text-[14px] text-white">
            Start intake
          </IntakeLink>
        </div>
      </div>
      <div className="h-20 md:hidden" aria-hidden />
    </>
  );
}
