import type { Locale } from "@/i18n/config";

export function formatPercent(score: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, { style: "percent" }).format(score / 100);
}
