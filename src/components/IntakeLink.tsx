import type { ReactNode } from "react";
import type { Offer } from "@/lib/offers";

/** "Get started" for one VCO product: a plain link to its own intake_url, exactly as returned.
 *  When VCO has no intake_url yet, show "Coming soon" instead of a link. */
export function IntakeLink({
  offer,
  className,
  children,
}: {
  offer: Offer | null | undefined;
  className?: string;
  children: ReactNode;
}) {
  if (!offer?.intakeUrl) {
    return (
      <span className={className} aria-disabled="true" style={{ opacity: 0.55, cursor: "default" }}>
        Coming soon
      </span>
    );
  }
  return (
    <a href={offer.intakeUrl} className={className}>
      {children}
    </a>
  );
}

/** "$199 · 1-month supply · if prescribed" from VCO data. */
export function priceLine(offer: Offer | null | undefined, fallback: string): string {
  if (!offer) return fallback;
  const parts = [`${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: Number.isInteger(offer.price) ? 0 : 2 }).format(offer.price)}`];
  if (offer.supplyLabel) parts.push(offer.supplyLabel);
  parts.push("if prescribed");
  return parts.join(" · ");
}
