# BrowserStack Accessibility Demo

**Internal project** — demo site for BrowserStack Accessibility tooling.

## Purpose

This repo is a demo landing page for showcasing BrowserStack's Accessibility toolkit. Use it in sales, enablement, and internal walkthroughs to show how the platform fits into real product workflows.

The site implements the **BrowserStack Accessibility — Advanced AI Platform** landing page, including feature cards for the Issue Detection Agent and Remediation Agent, compliance standards, workflow integration, and contact sections.

### What you can demo with this project


| Capability                     | How this project helps                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| **A11y Issue Detection Agent** | Run scans against the live site to surface WCAG violations across sections (nav, hero, forms, testimonials, footer).           |
| **A11y Remediation Agent**     | Use detected issues to generate fix suggestions and code snippets tied to actual components in this codebase.                  |
| **Website Scanner**            | Host the site (staging or production URL) and point the BrowserStack website scanner at it for full-page accessibility audits. |


## Figma design source

The companion design file is maintained separately in Figma — not in this repo.


| Resource                      | Link                                                                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **BrowserStack A11Y (Figma)** | [Open in Figma](https://www.figma.com/design/0KnaOWz8CLjBWQQg45cSdu/BrowserStack-A11Y?node-id=0-1&t=kJilhjJY94DfOWx1-1) |


Use the Figma file to demo the **BrowserStack Accessibility Figma plugin** — catch contrast, spacing, and structural issues during the design phase, then validate fixes against this live implementation.

Design system: **Precision Accessibility Interface** (Inter typography, high-contrast blue/orange palette, 1280px content grid).

## Quick start

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other commands

```bash
bun run build   # production build
bun run start   # serve production build
bun run lint    # ESLint
```

## Hosting for scanner demos

For website scanner demos, deploy this app and scan the public URL instead of `localhost`. Any static host that supports Next.js works — e.g. Vercel, internal staging, or a BrowserStack-accessible preview environment.

Typical flow:

1. Deploy the built site.
2. Run a BrowserStack Accessibility website scan on the hosted URL.
3. Walk through findings on nav, forms, images, headings, and contrast.
4. Optionally run the Remediation Agent on selected issues and map fixes back to `components/`.

## Project structure

```
app/              # Next.js App Router (layout, page, globals.css)
components/       # Page sections (Header, Hero, Features, etc.)
public/           # Static assets (logo, etc.)
```

## Internal use only

This is not a customer-facing product repo. Do not share credentials, API keys, or deployment URLs outside BrowserStack without approval.

## Credits

Built with ❤️ by **[Harsh Vishwakarma](https://github.com/imhxrsh)** 