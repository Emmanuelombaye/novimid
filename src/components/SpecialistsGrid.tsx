"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";

type Props = {
  showProviderLink?: boolean;
};

const points = [
  { title: "Licensed review", body: "A clinician evaluates your history before any treatment decision." },
  { title: "Individual decisions", body: "Medication and dose are prescribed only when clinically indicated." },
  { title: "Ongoing oversight", body: "Follow-up and adjustments stay with your care team." },
];

/** Provider network overview — no named clinician profiles until counsel confirms. */
export function SpecialistsGrid({ showProviderLink = true }: Props) {
  return (
    <section className="border-t-[0.5px] border-mist bg-cloud">
      <div className="shell section-y grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-white md:aspect-[4/5]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/physician-1.png"
              alt="A licensed clinician in a bright office"
              className="absolute inset-0 !h-full w-full !max-w-none object-cover object-[center_30%]"
              loading="lazy"
            />
          </div>
        </Reveal>
        <Reveal>
          <p className="label-caps">Provider network</p>
          <h2 className="mt-3 text-[clamp(2rem,4.2vw,3rem)] font-light leading-[1.06] tracking-[-0.03em] text-midnight">
            Real clinicians.
            <br />
            <span className="text-sage">Real decisions.</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] font-light leading-relaxed text-forest sm:text-[16px]">
            Independent U.S.-licensed clinicians review your intake and determine whether treatment is
            appropriate. Completing intake does not guarantee a prescription.
          </p>
          <ul className="mt-8 divide-y-[0.5px] divide-mist border-y-[0.5px] border-mist">
            {points.map((item) => (
              <li key={item.title} className="flex gap-4 py-5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden />
                <div>
                  <h3 className="text-[16px] font-normal text-midnight">{item.title}</h3>
                  <p className="mt-1 text-[14px] font-light leading-relaxed text-forest">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
          {showProviderLink ? (
            <Link
              href="/providers"
              className="mt-7 inline-flex min-h-11 items-center text-[14px] text-midnight underline-offset-4 hover:text-sage hover:underline"
            >
              Learn about our provider network →
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
