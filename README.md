<div align="center">

<img src="src/assets/icon.png" width="112" alt="Nucleus icon">

# nucleus.paulviandier.com

**The website of [Nucleus](https://github.com/506f6c6c7578/Nucleus), the macOS application that cleanly uninstalls your applications.**

[Visit the website](https://nucleus.paulviandier.com/en/) · [Download Nucleus](https://github.com/506f6c6c7578/Nucleus/releases/latest) · [Application code](https://github.com/506f6c6c7578/Nucleus)

<img src="public/og/home-en.png" width="720" alt="Your apps leave. So do their files.">

</div>

The website is bilingual (French and English) and fully static: no database, no forms, no trackers. It shares the visual identity of [paulviandier.com](https://paulviandier.com).

## Technologies

- [Astro](https://astro.build) and TypeScript
- [Tailwind CSS](https://tailwindcss.com) and [Lucide](https://lucide.dev)
- Native CSS animations and scrolling, without a library
- [nginx](https://nginx.org), running unprivileged, to serve the pages

## Run locally

Requirements: Node.js 22.23.4 or later, and pnpm.

```bash
pnpm install
pnpm dev
```

The website is available at `http://localhost:4321`.

| Command        | Effect                                    |
| -------------- | ----------------------------------------- |
| `pnpm dev`     | Starts the development server             |
| `pnpm check`   | Checks the types                          |
| `pnpm build`   | Checks the types, then builds the website |
| `pnpm preview` | Serves the built website                  |

## Edit the content

| Content                    | Location                                                                    |
| -------------------------- | --------------------------------------------------------------------------- |
| Text and FAQ               | [fr.ts](src/i18n/fr.ts) and [en.ts](src/i18n/en.ts)                         |
| Features and icons         | [features.ts](src/config/features.ts)                                       |
| Links and website address  | [site.ts](src/config/site.ts)                                               |
| Legal notice               | [src/content/pages/](src/content/pages/)                                    |
| Colors and fonts           | [global.css](src/styles/global.css)                                         |
| Screenshots                | [src/assets/screenshots/](src/assets/screenshots/), one folder per language |
| Share images               | [public/og/](public/og/), 1200 x 630                                        |

The build fails if a text is missing in either language.

Screenshots show fictional applications. Keep it that way: a real one would reveal the software installed on your Mac. Astro creates the AVIF and WebP versions from the PNG files.

Each language has its own screenshots, taken in the matching version of Nucleus. Each one has a version cropped for phones, with the same name, in the `mobile/` folder of its language. Update them together: the build fails if an image is missing.

The download button always leads to the latest version published on GitHub, so a new version of Nucleus requires no change to the website.

## Deploy with Dokploy

The repository provides a [Dockerfile](Dockerfile) and a [compose.yaml](compose.yaml). No environment variable is needed.

1. In Cloudflare, add a DNS record for `nucleus` identical to the one of the main domain, with the proxy enabled.
2. In a Dokploy project, create a **Compose** service linked to this repository, on the `main` branch.
3. Set `./compose.yaml` as the Compose file path.
4. In **Domains**, add `nucleus.paulviandier.com` with the `nucleus-website` service, port `8080` and HTTPS enabled.
5. Start the deployment.

In Cloudflare, keep the **Full (strict)** encryption mode. Leave Rocket Loader and the automatic injection of Web Analytics disabled: the security policy of the website blocks their scripts.

## Security

- The container runs unprivileged, with a read-only file system.
- The Content Security Policy (CSP) only allows files from the website. Astro computes the hash of each script and style during the build.
- [nginx](nginx/default.conf) adds the other headers: HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and protection against embedding in another page.
- The server keeps no visit logs.

On every push to `main` and every pull request, GitHub builds the container, then [checks](nginx/check.sh) its pages and headers.

To report a vulnerability, write to [contact@paulviandier.com](mailto:contact@paulviandier.com) instead of opening a public issue.

## License

The code of this website is public, but [all rights are reserved](LICENSE). The Nucleus application is distributed separately, under the [MIT License](https://github.com/506f6c6c7578/Nucleus/blob/main/LICENSE).
