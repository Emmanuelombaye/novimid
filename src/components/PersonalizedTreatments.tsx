"use client";

import Link from "next/link";
import type { Offer } from "@/lib/offers";
import { offerImage } from "@/lib/offers";
import { IntakeLink, priceLine } from "./IntakeLink";
import { Reveal } from "./Reveal";

/* Hand-written card copy for the designed programs, used only when VCO lists a matching product. */
const programCopy: Record<string, { body: string; stage: string }> = {
  semaglutide: {
    body: "Weekly clinician-guided care for weight management — prescribed only when clinically appropriate.",
    stage: "bg-[#E7F0E8]",
  },
  tirzepatide: {
    body: "Weekly physician-directed dual-pathway support — reviewed by a licensed clinician before any prescription is issued.",
    stage: "bg-[#EAF2EC]",
  },
};

/** One VCO product as a program card. "Start" goes to the product's own intake_url. */
export function ProgramCard({ offer, eager = false }: { offer: Offer; eager?: boolean }) {
  const copy = offer.tone ? programCopy[offer.tone] : undefined;
  const img = offerImage(offer);
  return (
    <article className="flex h-full flex-col rounded-[24px] border border-mist bg-cloud/40 p-6 sm:rounded-[28px] sm:p-7">
      <span className="w-fit rounded-full border border-mist bg-white px-3 py-1 text-[12px] font-normal text-forest">
        {offer.categoryName ?? "Program"}
      </span>

      <div
        className={`relative mx-auto mt-5 aspect-square w-full max-w-[15rem] overflow-hidden rounded-[20px] ${copy?.stage ?? "bg-[#E7F0E8]"}`}
      >
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={`${offer.name} — illustrative product image`}
            className="h-full w-full object-contain object-center p-5 sm:p-6"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        ) : null}
      </div>

      <h3 className="mt-6 font-[family-name:var(--font-dm-sans)] text-[1.45rem] font-medium leading-tight tracking-[-0.02em] text-midnight sm:text-[1.6rem]">
        {offer.name}
      </h3>
      <p className="mt-2.5 flex-1 text-[14px] font-light leading-relaxed text-forest sm:text-[15px]">
        {offer.shortDescription ?? copy?.body ?? ""}
      </p>
      <p className="mt-3 text-[13px] font-medium text-midnight/70">
        {priceLine(offer, "")}
        {offer.video ? " · Includes a video visit" : ""}
      </p>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <IntakeLink
          offer={offer}
          className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-sage px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#5F8165]"
        >
          Start clinical intake
        </IntakeLink>
        <Link
          href={`/treatments/${offer.slug}`}
          className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-midnight/25 bg-white px-5 text-[14px] font-medium text-midnight transition-colors hover:border-midnight"
        >
          Learn more
        </Link>
      </div>
    </article>
  );
}

/**
 * Homepage treatments — one card per product VCO lists on the website.
 */
export function PersonalizedTreatments({ offers }: { offers: Offer[] }) {
  if (!offers.length) return null;
  const names = offers.map((o) => o.name);
  const nameList =
    names.length <= 2 ? names.join(" or ") : `${names.slice(0, -1).join(", ")} or ${names.at(-1)}`;

  return (
    <section
      id="treatments"
      className="relative scroll-mt-20 bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="shell">
        <Reveal>
          <div className="mx-auto max-w-[40rem] text-center">
            <p className="label-caps">Programs</p>
            <h2 className="mt-3 font-[family-name:var(--font-dm-sans)] text-[clamp(1.85rem,4.5vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.03em] text-midnight">
              {offers.length === 2 ? "Two clear programs." : "Clear programs."}
              <br className="hidden sm:block" />{" "}
              One clinical standard.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[15px] font-light leading-relaxed text-forest sm:text-[16px]">
              {nameList} — each shown separately, each reviewed by a licensed clinician.
              Completing intake does not guarantee a prescription.
            </p>
          </div>
        </Reveal>

        <div
          className={`mx-auto mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 ${offers.length > 2 ? "max-w-6xl lg:grid-cols-3" : "max-w-4xl"}`}
        >
          {offers.map((offer, i) => (
            <Reveal key={offer.slug} delayMs={i * 90}>
              <ProgramCard offer={offer} eager={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
