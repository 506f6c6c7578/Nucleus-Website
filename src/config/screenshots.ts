import type { ImageMetadata } from "astro";
import type { Locale } from "@/i18n/config";

const images = import.meta.glob<ImageMetadata>("/src/assets/screenshots/**/*.png", {
  eager: true,
  import: "default",
});

export type ScreenshotId =
  | "uninstall"
  | "map"
  | "network"
  | "dependencies"
  | "environment"
  | "signatures";

function findImage(path: string): ImageMetadata {
  const image = images[`/src/assets/screenshots/${path}.png`];
  if (!image) throw new Error(`Missing screenshot: ${path}.png`);
  return image;
}

export function getScreenshot(locale: Locale, id: ScreenshotId) {
  return {
    src: findImage(`${locale}/${id}`),
    mobileSrc: findImage(`${locale}/mobile/${id}`),
  };
}
