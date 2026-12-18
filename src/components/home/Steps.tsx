import Link from "next/link";

const steps = [
  {
    n: "01",
    title: "Choose a program",
    body: "Pick your medication and option. Prices are shown up front.",
  },
  {
    n: "02",
    title: "Complete a secure intake",
    body: "Answer medical questions and add a card. It's held — not charged.",
  },
  {
    n: "03",
    title: "Licensed-clinician review",
    body: "A U.S.-licensed clinician decides whether treatment is appropriate.",
  },
  {
    n: "04",
    title: "Ships if prescribed",
    body: "Only then is your card charged and your order filled by a licensed pharmacy.",
  },
] as const;

export function Steps() {
  return (
    <section className="bg-white">
      <div className="shell section-y grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-cloud lg:sticky lg:top-28 lg:aspect-[4/5]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/how-care-experience.jpg"
              alt="A woman completing her intake on a laptop at home"
              className="absolute inset-0 !h-full w-full !max-w-none object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div>
          <p className="label-caps">How it works</p>
          <h2 className="mt-3 max-w-[16ch] text-[clamp(2rem,4.4vw,3rem)] font-light leading-[1.06] tracking-[-0.03em] text-midnight">
            Four steps. One clinician deciding.
          </h2>
          <ol className="mt-10 border-t-[0.5px] border-mist">
            {steps.map((s) => (
              <li key={s.n} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b-[0.5px] border-mist py-7 sm:grid-cols-[5rem_1fr]">
                <span className="font-[family-name:var(--font-dm-serif)] text-[2rem] leading-none text-sage-light sm:text-[2.6rem]">
                  {s.n}
                </span>
                <div>
                  <h3 className="text-[1.2rem] font-normal tracking-[-0.01em] text-midnight sm:text-[1.3rem]">{s.title}</h3>
                  <p className="mt-1.5 max-w-md text-[15px] font-light leading-relaxed text-forest">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-[14px] border-[0.5px] border-mist bg-cloud px-5 py-4 text-[13px] font-light leading-relaxed text-forest">
            <span className="font-normal text-midnight">Important.</span> Completing intake does not guarantee a
            prescription. Compounded medications are not FDA-approved.{" "}
            <Link href="/policies/fda-and-medical-disclaimer" className="text-sage underline-offset-2 hover:underline">
              Read the disclosure
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
