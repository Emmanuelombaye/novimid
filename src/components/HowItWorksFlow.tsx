"use client";

import { getImageProps } from "next/image";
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

const stepFrames: { src: string; alt: string; width: number; height: number; card: string; detail: string }[] = [
  {
    src: "/images/how-step3.jpg",
    alt: "Adult completing a secure intake at home",
    width: 1400,
    height: 1050,
    card: "Intake",
    detail: "Started",
  },
  {
    src: "/images/care-woman.jpg",
    alt: "Adult ready for a clinician review",
    width: 1200,
    height: 1200,
    card: "Eligibility",
    detail: "In review",
  },
  {
    src: "/images/how-care-experience.jpg",
    alt: "Adult reviewing a personal care plan",
    width: 1280,
    height: 960,
    card: "Clinician",
    detail: "Assigned",
  },
  {
    src: "/images/cta-band-care.jpg",
    alt: "Care continuing after treatment begins",
    width: 1400,
    height: 933,
    card: "Pharmacy",
    detail: "If prescribed",
  },
  {
    src: "/images/care-man.jpg",
    alt: "Adult continuing follow-up",
    width: 1200,
    height: 1200,
    card: "Follow-up",
    detail: "Ongoing",
  },
];

const leads = [
  "Share your goals in a short intake.",
  "Confirm eligibility and the next step.",
  "A licensed clinician reviews your history.",
  "Medication ships only when prescribed.",
  "Care continues after delivery.",
];

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <rect x="1.2" y="1.2" width="19.6" height="19.6" rx="4" stroke="#0E0B20" strokeWidth="1.4" />
      <path d="M6.2 11.2l3 3.1 6.6-6.8" stroke="#0E0B20" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HowHero() {
  const alt = media.howItWorks.desktop.alt;
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    alt,
    src: media.howItWorks.desktop.src,
    width: media.howItWorks.desktop.width,
    height: media.howItWorks.desktop.height,
    quality: media.howItWorks.desktop.quality,
    sizes: "100vw",
  });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    alt,
    src: media.howItWorks.mobile.src,
    width: media.howItWorks.mobile.width,
    height: media.howItWorks.mobile.height,
    quality: media.howItWorks.mobile.quality,
    sizes: "100vw",
  });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source media="(max-width: 767px)" srcSet={mobile} />
      <img
        {...rest}
        alt={alt}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
      />
    </picture>
  );
}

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
        <HowHero />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/10" />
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

      <section className="hiw-timeline mx-auto max-w-[1180px] px-5 md:px-8">
        {howSteps.map((step, index) => {
          const frame = stepFrames[index];
          return (
            <article className="hiw-step" key={step.n}>
              <div className="hiw-step__photo">
                <SiteImage
                  image={{
                    src: frame.src,
                    alt: frame.alt,
                    width: frame.width,
                    height: frame.height,
                    quality: 70,
                    sizes: "(max-width: 768px) 92vw, 38vw",
                  }}
                  fill
                  className="object-cover"
                />
                <div className="hiw-step__card">
                  <div>
                    <p className="text-[11px] leading-tight text-[#0E0B20]/70">{frame.card}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#3D9A5F]" aria-hidden />
                      {frame.detail}
                    </p>
                  </div>
                  <svg width="36" height="22" viewBox="0 0 36 22" fill="none" aria-hidden>
                    <circle cx="6" cy="14" r="3" fill="#E24B4B" />
                    <circle cx="16" cy="9" r="3" fill="#3D9A5F" />
                    <circle cx="28" cy="6" r="3" fill="#3D9A5F" />
                  </svg>
                </div>
              </div>
              <div className="hiw-step__label">
                <span>Step {step.n}</span>
              </div>
              <div className="hiw-step__copy">
                <h3>
                  {step.title} {step.titleItalic}
                </h3>
                <p className="hiw-step__lead">{leads[index]}</p>
                {step.chips ? (
                  <ul className="hiw-step__checks">
                    {step.chips.map((chip) => (
                      <li key={chip}>
                        <CheckIcon />
                        <span>{chip}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {index === 0 ? (
                  <div className="mt-6">
                    <StartButton>Get started</StartButton>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
        <div className="relative z-10 bg-white py-8 text-center md:py-12">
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

      <section className="hiw-faq">
        <SiteImage
          image={{ ...media.about.californiaBand, quality: 70 }}
          fill
          className="object-cover"
        />
        <div className="hiw-faq__panel relative z-10">
          <h2 className="font-[family-name:var(--font-dm-serif)] text-[2.75rem] leading-none font-normal md:text-[3.4rem]">
            FAQs
          </h2>
          <div className="mt-4 border-t border-[#0E0B20]">
            {faqExtended.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className={`hiw-faq__item${open ? " is-open" : ""}`}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    <span className="font-[family-name:var(--font-dm-serif)] text-[1.35rem] leading-snug md:text-[1.5rem]">
                      {item.q}
                    </span>
                    <span className="hiw-faq__plus" aria-hidden />
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[68ch] pb-6 text-[1.05rem] leading-relaxed">{item.a}</p>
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
