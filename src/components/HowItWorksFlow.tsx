"use client";

import Link from "next/link";
import { useState } from "react";
import { faqExtended } from "@/lib/content";
import { howSteps } from "@/lib/how-it-works";
import { media } from "@/lib/media";
import { SiteImage } from "./SiteImage";

const ticker = [
  "Licensed clinicians",
  "U.S. pharmacy partners",
  "Physician-directed care",
  "Ongoing follow-up",
];

const careFor = [
  "Weight management",
  "Semaglutide",
  "Tirzepatide",
  "Physician review",
  "Licensed pharmacy fulfillment",
  "Ongoing follow-up",
];

function StartButton({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <Link
      href="/start"
      className={`inline-flex items-center justify-center bg-[#F8F931] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.075rem] text-[#0E0B20] transition-colors hover:bg-[#ecee2a] ${className}`}
      style={{ borderRadius: 5 }}
    >
      {children}
      <span className="ml-3 inline-block h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-[#0E0B20]" aria-hidden />
    </Link>
  );
}

export function HowItWorksFlow() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const tickerLoop = [...ticker, ...ticker];

  return (
    <div className="bg-white text-[#0E0B20]">
      <section className="relative flex min-h-[31.25rem] items-end overflow-hidden md:min-h-[45rem]">
        <SiteImage
          image={media.hero.mobile}
          fill
          priority
          className="object-cover object-[center_18%] md:hidden"
        />
        <SiteImage
          image={media.hero.desktop}
          fill
          priority
          className="hidden object-cover object-[center_30%] md:block"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[59rem] px-5 pb-6 text-center md:pb-8">
          <h1 className="font-[family-name:var(--font-dm-serif)] text-[2.125rem] leading-[1.05] font-normal text-white md:text-[4.25rem]">
            How it works
          </h1>
          <p className="mx-auto mt-4 max-w-[36rem] text-[1.05rem] leading-snug font-medium text-white md:text-[1.35rem]">
            Physician-led weight management. A clear intake, licensed review, and pharmacy fulfillment when prescribed.
          </p>
          <StartButton className="mt-6 w-full md:mt-8 md:w-auto md:min-w-[28.75rem]">
            Start today
          </StartButton>
        </div>
      </section>

      <div className="hiw-marquee" aria-hidden>
        <div className="hiw-marquee__track md:hidden">
          {tickerLoop.map((item, i) => (
            <span className="hiw-marquee__item" key={`${item}-${i}`}>
              {item}
            </span>
          ))}
        </div>
        <div className="hiw-marquee__row hidden md:flex">
          {ticker.map((item) => (
            <span className="hiw-marquee__item" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="bg-white px-5 pt-12 pb-2 md:pt-16">
        <h2 className="text-center font-[family-name:var(--font-dm-serif)] text-[2.5rem] leading-none font-normal md:text-[3.25rem]">
          How it works
        </h2>
      </section>

      <section className="mx-auto max-w-[1385px] px-5 md:px-8">
        {howSteps.map((step, index) => (
          <article className="hiw-step" key={step.n}>
            <div className="hiw-step__image">
              <div className="relative aspect-[640/432] w-full overflow-hidden">
                <SiteImage image={step.image} fill className="object-cover" />
              </div>
            </div>
            <div className="hiw-step__label">
              <span>Step {step.n}</span>
            </div>
            <div className="hiw-step__copy">
              <h3 className="my-2.5 font-[family-name:var(--font-dm-serif)] text-[2rem] leading-[1.1] font-normal md:text-[2.8rem]">
                {step.title} {step.titleItalic}
              </h3>
              <p className="my-2.5 text-[1.05rem] leading-snug font-medium">{step.body}</p>
              {step.chips ? (
                <ul className="hiw-step__checks">
                  {step.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              ) : null}
              {index === 0 ? <StartButton>Get started</StartButton> : null}
            </div>
          </article>
        ))}
        <div className="bg-white py-8 text-center md:py-12">
          <StartButton className="w-full md:w-auto md:min-w-[18rem]">Start today</StartButton>
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:py-24">
        <h2 className="mx-auto max-w-[40rem] text-center font-[family-name:var(--font-dm-serif)] text-[2.15rem] leading-[1.1] font-normal md:text-[3rem]">
          Novimid includes care for
        </h2>
        <ul className="mx-auto mt-10 grid max-w-[56.25rem] grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-3">
          {careFor.map((item) => (
            <li key={item} className="border-t border-[#0E0B20]/15 pt-4 text-[1.05rem] leading-snug">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <StartButton>Get started now</StartButton>
        </div>
      </section>

      <section className="bg-[#F7F6F4] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[52rem]">
          <h2 className="mb-8 text-center font-[family-name:var(--font-dm-serif)] text-[2.5rem] font-normal md:text-[3.25rem]">
            FAQs
          </h2>
          <div className="border-t border-[#0E0B20]/20">
            {faqExtended.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className="border-b border-[#0E0B20]/20">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    <span className="font-[family-name:var(--font-dm-serif)] text-[1.25rem] leading-snug md:text-[1.45rem]">
                      {item.q}
                    </span>
                    <span className="text-[1.5rem] leading-none" aria-hidden>
                      {open ? "–" : "+"}
                    </span>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[62ch] pb-5 text-[1rem] leading-relaxed font-light">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 text-center md:py-28">
        <h2 className="mx-auto max-w-[18ch] font-[family-name:var(--font-dm-serif)] text-[2.4rem] leading-[1.05] font-normal md:text-[3.5rem]">
          Start with a physician-led plan.
        </h2>
        <StartButton className="mt-8 w-full md:w-auto md:min-w-[22rem]">Start today</StartButton>
      </section>
    </div>
  );
}
