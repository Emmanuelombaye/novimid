import type { Metadata } from "next";
import { HowItWorksFlow } from "@/components/HowItWorksFlow";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "See how Novimid works — intake, licensed-provider review, personalized protocol when appropriate, pharmacy fulfillment if prescribed, and ongoing follow-up.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return <HowItWorksFlow />;
}
