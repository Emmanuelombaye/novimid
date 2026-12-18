// Old product slug -> new slug. When VCO's webhook reports a previous_slug (logged in Vercel's
// function logs as "VCO slug changed"), add the pair here so old links keep working.
export const redirects: [from: string, to: string][] = [
  // ['semaglutide', 'semaglutide-weight-loss'],
];
