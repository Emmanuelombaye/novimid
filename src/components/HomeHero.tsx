import Image from "next/image";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="ac-hero">
      <div className="ac-hero__copy">
        <h1>
          Physician review
          <br />
          required
        </h1>
        <p>
          Complete a short intake so a licensed clinician can review your history. Treatment is prescribed only when it is appropriate.
        </p>
        <Link href="/start" className="ac-hero__btn">
          Get started
          <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="ac-hero__stage">
        <Image src="/images/vial-blue.png" alt="" width={344} height={810} priority className="ac-vial ac-vial--blue" />
        <Image src="/images/vial-spray.png" alt="" width={244} height={882} priority className="ac-vial ac-vial--spray" />
        <Image src="/images/vial-lg.png" alt="10 mL glass vial" width={450} height={829} priority className="ac-vial ac-vial--lg" />
        <Image src="/images/vial-sm.png" alt="" width={343} height={849} priority className="ac-vial ac-vial--sm" />
      </div>
    </section>
  );
}
