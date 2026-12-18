import type { Metadata } from "next";
import Link from "next/link";
import { StartChooser } from "@/components/StartChooser";
import { brand } from "@/lib/content";
import { getCatalog } from "@/lib/vco";

export const metadata: Metadata = {
  title: "Start your protocol",
  description:
    "Choose a program to begin your secure clinical intake with novimid. Completing intake does not guarantee a prescription.",
  alternates: { canonical: "/start" },
};

/** Program chooser: each card opens that product's own VCO intake. */
export default async function StartPage() {
  const { families } = await getCatalog();

  return (
    <div className="min-h-screen bg-[#F7F9F7]">
      <header className="border-b-[0.5px] border-mist bg-white">
        <div className="shell flex h-16 items-center justify-between">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2.5" aria-label={`${brand.displayName} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/Novimid_ICON-DARK.svg" alt="" className="h-8 w-8 rounded-[5px] object-contain sm:h-9 sm:w-9" />
            <span className="font-[family-name:var(--font-dm-sans)] text-[1.15rem] font-medium tracking-[-0.02em] text-midnight sm:text-[1.25rem]">
              {brand.displayName}
            </span>
          </Link>
          <Link href="/faq" className="text-[14px] text-forest hover:text-sage">
            Questions?
          </Link>
        </div>
      </header>

      <main className="shell py-10 sm:py-14">
        <div className="mx-auto max-w-[40rem] text-center">
          <p className="label-caps">Get started</p>
          <h1 className="mt-3 font-[family-name:var(--font-dm-sans)] text-[clamp(1.85rem,4.5vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.03em] text-midnight">
            Let&apos;s find your program.
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-[15px] font-light leading-relaxed text-forest sm:text-[16px]">
            Two quick choices, then a secure medical intake. A licensed clinician reviews every
            intake — completing it does not guarantee a prescription.
          </p>
        </div>

        <div className="mt-10">
          {families.length ? (
            <StartChooser families={families} />
          ) : (
            <p className="text-center text-[15px] font-light text-forest">New programs are coming soon.</p>
          )}
        </div>
      </main>
    </div>
  );
}
