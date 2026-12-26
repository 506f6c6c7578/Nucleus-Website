import { CircleQuestionMark, Download, LayoutGrid, ShieldCheck } from "@lucide/astro";

export const sectionIcons = {
  features: LayoutGrid,
  security: ShieldCheck,
  installation: Download,
  faq: CircleQuestionMark,
};

export type SectionId = keyof typeof sectionIcons;

export const sectionIds = Object.keys(sectionIcons) as SectionId[];
