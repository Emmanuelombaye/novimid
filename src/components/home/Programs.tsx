import Link from "next/link";
import type { Family } from "@/lib/offers";
import { FamilyCard } from "../catalog/FamilyCard";

/** Every program VCO lists, grouped by medication. New products appear here automatically. */
export function Programs({ families }: { families: Family[] }) {
  if (!families.length) return null;
  return (
    <section id="programs" className="scroll-mt-20 border-t-[0.5px] border-mist bg-cloud">
      <div className="shell section-y">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="label-caps">Programs</p>
            <h2 className="mt-3 text-[clamp(2rem,4.4vw,3rem)] font-light leading-[1.06] tracking-[-0.03em] text-midnight">
              Choose your medication.
              <br />
              <span className="text-sage">Then your option.</span>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] font-light leading-relaxed text-forest sm:text-[16px]">
              Every program is reviewed by a licensed clinician before anything is prescribed.
              Prices are what you pay if your clinician approves treatment.
            </p>
          </div>
          <Link href="/treatments" className="text-[14px] text-midnight underline-offset-4 hover:text-sage hover:underline">
            Compare all treatments →
          </Link>
        </div>

        <div
          className={`mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 ${families.length >= 3 ? "xl:grid-cols-3" : ""}`}
        >
          {families.map((f, i) => (
            <FamilyCard key={f.key} family={f} eager={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
