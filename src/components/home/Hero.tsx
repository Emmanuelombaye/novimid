import Link from "next/link";
import { formatPrice, type Family } from "@/lib/offers";

const checks = ["Licensed U.S. clinicians", "Card held — charged only if prescribed", "Ships from licensed pharmacies"];

/** Homepage hero. Prices shown here are live from VCO. */
export function Hero({ families }: { families: Family[] }) {
  const from = families.length ? Math.min(...families.map((f) => f.fromPrice)) : null;

  return (
    <section className="relative bg-white">
      <div className="shell grid items-center gap-10 pt-8 pb-14 sm:pt-12 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-20 lg:gap-16 lg:pt-16">
        <div className="max-w-xl">
          <p className="label-caps">Physician-directed weight care</p>
          <h1 className="mt-5 font-[family-name:var(--font-dm-serif)] text-[clamp(2.6rem,6.2vw,4.4rem)] leading-[1.02] tracking-[-0.025em] text-midnight">
            Weight care,
            <br />
            <span className="text-sage">clinically</span> guided.
          </h1>
          <p className="mt-6 max-w-[34rem] text-[16px] font-light leading-relaxed text-forest sm:text-[17px]">
            Choose a once-weekly program, complete a secure intake, and a licensed clinician
            decides whether it&apos;s right for you. No prescription is guaranteed — and your card
            is only charged if one is written.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#programs"
              className="inline-flex h-13 items-center justify-center rounded-full bg-midnight px-7 text-[15px] font-normal text-white transition-colors hover:bg-sage"
            >
              {from !== null ? `Find your program · from ${formatPrice(from)}` : "Find your program"}
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex h-13 items-center justify-center rounded-full border-[0.5px] border-midnight/40 px-7 text-[15px] font-normal text-midnight transition-colors hover:border-midnight"
            >
              How it works
            </Link>
          </div>

          <ul className="mt-9 grid gap-2.5 sm:grid-cols-1">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-2.5 text-[14px] font-light text-forest">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-sage-mist/60 text-sage" aria-hidden>
                  <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" fill="none">
                    <path d="m2 5.2 1.9 1.8L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-cloud sm:aspect-square md:aspect-[5/6]">
            <picture>
              <source media="(max-width: 767px)" srcSet="/images/hero-mobile.jpg" />
              <img
                src="/images/hero-desktop.jpg"
                alt="A couple smiling together at home"
                className="absolute inset-0 !h-full w-full !max-w-none object-cover object-[58%_30%]"
                fetchPriority="high"
              />
            </picture>
          </div>

          {families.length ? (
            <div className="absolute -bottom-6 left-4 right-4 rounded-[18px] border-[0.5px] border-mist bg-white p-4 shadow-[0_20px_50px_-28px_rgba(44,58,53,0.5)] sm:left-auto sm:right-6 sm:w-[19rem] md:-left-10 md:right-auto">
              <p className="text-[11px] tracking-[0.14em] text-sage-mid uppercase">Programs available</p>
              <ul className="mt-2 divide-y-[0.5px] divide-mist">
                {families.slice(0, 4).map((f) => (
                  <li key={f.key}>
                    <Link
                      href={`/treatments/${f.variants[0].slug}`}
                      className="flex items-center justify-between py-2 text-[14px] text-midnight hover:text-sage"
                    >
                      <span>{f.name}</span>
                      <span className="text-[13px] text-forest">from {formatPrice(f.fromPrice)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
