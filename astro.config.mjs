import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { site } from "./src/config/site.ts";
import { defaultLocale, locales } from "./src/i18n/config.ts";

const localFont = (name, file, weight, fallbacks) => ({
  provider: fontProviders.local(),
  name,
  cssVariable: `--font-${file}`,
  fallbacks,
  options: {
    variants: [
      {
        src: [`@fontsource-variable/${file}/files/${file}-latin-wght-normal.woff2`],
        weight,
        style: "normal",
      },
    ],
  },
});

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "base-uri 'none'",
        "connect-src 'self'",
        "font-src 'self'",
        "form-action 'none'",
        "img-src 'self'",
      ],
    },
  },
  markdown: { syntaxHighlight: false },
  i18n: {
    defaultLocale,
    locales: [...locales],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    localFont("Geist", "geist", "100 900", ["system-ui", "sans-serif"]),
    localFont("Space Grotesk", "space-grotesk", "300 700", ["system-ui", "sans-serif"]),
    localFont("JetBrains Mono", "jetbrains-mono", "100 800", ["ui-monospace", "monospace"]),
  ],
});
