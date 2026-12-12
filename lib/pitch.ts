export type PitchData = {
  SALES_INTRO: string;
  SALES_STEPS: { n: string; title: string; open: { label: string; href: string }; say: string[]; ask?: string }[];
  OBJECTIONS: { q: string; a: string }[];
  SALES_RULES: string[];
  HR_HERO: { title: string; lead: string };
  HR_BLOCKS: { title: string; body: string[] }[];
  HR_STEPS: string[];
};
