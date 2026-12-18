// Hand-written program copy, keyed by medication family. Shown only when VCO lists a product
// in that family. New families without an entry fall back to VCO's own descriptions.

export type FamilyCopy = {
  tagline: string;
  blurb: string;
  highlights: string[];
};

export const familyCopy: Record<string, FamilyCopy> = {
  semaglutide: {
    tagline: "Weekly GLP-1 care, clinician-guided",
    blurb:
      "A once-weekly program for weight management, considered only after a licensed clinician reviews your history. Dosing is set and adjusted by your clinician.",
    highlights: ["Once-weekly", "Clinician-set dosing", "Includes B12"],
  },
  tirzepatide: {
    tagline: "Dual-pathway GLP-1/GIP care",
    blurb:
      "A once-weekly program that works on two appetite pathways, considered only after licensed-clinician review. Your clinician decides whether it fits.",
    highlights: ["Once-weekly", "Dual-pathway", "Clinician-set dosing"],
  },
};

export const genericHighlights = ["Licensed-clinician review", "Rx only if appropriate", "Ships when prescribed"];
