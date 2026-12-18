"use client";

import { media } from "@/lib/media";
import { CtaBand } from "./CtaBand";
import { HomeFaqSection } from "./HomeFaqSection";
import { Reveal } from "./Reveal";
import { SpecialistsGrid } from "./SpecialistsGrid";
import { WhyNovimidGrid } from "./WhyNovimid";

/** Lower homepage: clinicians, why Novimid, FAQ and closing CTA. */
export function HomeSections() {
  return (
    <>
      <SpecialistsGrid />

      <section className="border-t-[0.5px] border-mist bg-white py-12 sm:py-16">
        <div className="shell">
          <Reveal>
            <p className="label-caps text-center">Why Novimid</p>
            <h2 className="mt-3 text-center text-[clamp(1.8rem,3.6vw,2.5rem)] font-light tracking-[-0.03em] text-midnight">
              Care that stays clinical.
            </h2>
          </Reveal>
          <Reveal>
            <WhyNovimidGrid />
          </Reveal>
        </div>
      </section>

      <HomeFaqSection />

      <CtaBand
        image={media.closingCtaLifestyle}
        headline="Built around"
        headlineLine2="your goals."
        primaryLabel="Get started"
        secondaryLabel="Explore treatments"
        secondaryHref="/treatments"
        objectPosition="object-cover object-[70%_center]"
      />
    </>
  );
}
