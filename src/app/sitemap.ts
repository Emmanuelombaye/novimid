import type { MetadataRoute } from "next";
import { listProducts } from "@/lib/vco";

const base = "https://novimid.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "",
    "/how-it-works",
    "/treatments",
    "/about",
    "/providers",
    "/faq",
    "/start",
    "/policies",
    "/policies/consent-to-telehealth",
    "/policies/hipaa-notice",
    "/policies/terms-of-use",
    "/policies/provider-network",
    "/policies/fda-and-medical-disclaimer",
    "/policies/privacy-policy",
  ];

  const pages: MetadataRoute.Sitemap = paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  // One entry per product VCO lists on the website.
  const products = (await listProducts()).map((p) => ({
    url: `${base}/treatments/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...pages, ...products];
}
