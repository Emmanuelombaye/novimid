/** Product image on a Cloud panel. Cut-out vials for known medications, VCO images otherwise,
 *  and the Novimid mark when VCO has no image. */
export function ProductArt({
  src,
  alt,
  className = "",
  eager = false,
  size = "md",
}: {
  src: string | null;
  alt: string;
  className?: string;
  eager?: boolean;
  size?: "md" | "lg";
}) {
  const cutout = !!src && src.startsWith("/images/vial-");
  return (
    <div
      className={`relative grid place-items-center overflow-hidden rounded-[20px] border-[0.5px] border-mist bg-cloud ${className}`}
    >
      {/* Soft floor ellipse so cut-outs sit on the panel */}
      {cutout ? (
        <span
          aria-hidden
          className="absolute bottom-[12%] left-1/2 h-[6%] w-[38%] -translate-x-1/2 rounded-[50%] bg-midnight/10 blur-[10px]"
        />
      ) : null}
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={
            cutout
              ? `absolute inset-0 m-auto !w-auto !max-w-[80%] object-contain ${size === "lg" ? "!h-[76%]" : "!h-[72%]"}`
              : "!h-full w-full !max-w-none object-cover"
          }
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/Novimid_LOGOMARK-FLAT.svg" alt="" className="!h-1/4 !w-auto opacity-60" />
      )}
    </div>
  );
}
