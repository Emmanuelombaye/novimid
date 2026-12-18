export const whyPoints = [
  {
    title: "Clear prices",
    body: "Every program option shows its price up front, before you start.",
  },
  {
    title: "No separate consultation charge",
    body: "The online clinical consultation is part of the program price.",
  },
  {
    title: "No standard-shipping fee",
    body: "Standard shipping is included once a prescription is approved.",
  },
  {
    title: "Licensed-provider review",
    body: "An independent clinician decides whether treatment is appropriate.",
  },
  {
    title: "Secure online experience",
    body: "Intake, identification, and messages stay inside your account.",
  },
  {
    title: "Ongoing support",
    body: "Program support and routine follow-up are included, not upsold.",
  },
  {
    title: "Easy program management",
    body: "Cancel, review orders, and track status from your account.",
  },
] as const;

export const whyIntro =
  "A deliberately simple commercial model, described plainly so nothing arrives as a surprise later.";

/** Why novimid — plain benefit list adapted from transparent-pricing telehealth pattern. */
export function WhyNovimidGrid() {
  return (
    <div className="mx-auto mt-6 max-w-6xl">
      <p className="mx-auto max-w-xl text-center font-[family-name:var(--font-dm-sans)] text-[15px] font-light leading-relaxed text-forest sm:text-[16px]">
        {whyIntro}
      </p>
      <ul className="mt-10 grid overflow-hidden rounded-[20px] border-[0.5px] border-mist bg-mist sm:grid-cols-2 lg:grid-cols-4 [&>li]:bg-white" style={{ gap: "0.5px" }}>
        {whyPoints.map((item, i) => (
          <li key={item.title} className={`p-6 sm:p-7 ${i === 0 ? "sm:col-span-2 bg-cloud!" : ""}`}>
            <span className="font-[family-name:var(--font-dm-serif)] text-[1.3rem] leading-none text-sage-light">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-[16px] font-normal tracking-[-0.01em] text-midnight sm:text-[17px]">{item.title}</h3>
            <p className="mt-1.5 text-[14px] font-light leading-relaxed text-forest">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
