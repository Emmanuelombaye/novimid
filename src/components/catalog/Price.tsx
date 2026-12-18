import { formatPrice, priceSuffix, type Offer } from "@/lib/offers";

export function Price({ offer, className = "" }: { offer: Pick<Offer, "price" | "supplyLabel">; className?: string }) {
  const suffix = priceSuffix(offer);
  return (
    <span className={className}>
      <span className="font-normal text-midnight">{formatPrice(offer.price)}</span>
      {suffix ? <span className="text-forest/70"> {suffix}</span> : null}
    </span>
  );
}
