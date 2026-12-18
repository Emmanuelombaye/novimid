import Link from "next/link";

export function Disclosure() {
  return (
    <section className="border-t-[0.5px] border-mist bg-cloud py-10">
      <div className="shell max-w-3xl text-center">
        <p className="text-[13px] font-light leading-relaxed text-forest">
          Compounded medications are not FDA-approved drug products. They are prepared for individual
          patients pursuant to a valid prescription through licensed U.S. pharmacy partners when clinically
          indicated. Completing intake does not guarantee a prescription.{" "}
          <Link href="/policies/fda-and-medical-disclaimer" className="text-sage underline-offset-4 hover:underline">
            Compounding disclosure
          </Link>
        </p>
      </div>
    </section>
  );
}
