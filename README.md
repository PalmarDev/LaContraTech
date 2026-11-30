# La Contra Tech corporate website

Independent marketing website for La Contra Tech, C.A. It presents Pendiente,
UrbanAI, Abel and custom engineering services in Spanish. All visual demonstrations
are synthetic illustrations. This repository does not connect to cameras, Vision AI,
Edge devices or operational product backends.

## Run locally

Use a maintained Node.js release compatible with Next.js 15 and npm. The implementation
was verified with Node 24.14.0 and npm 11.14.1.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3107
```

Open http://127.0.0.1:3107. Check the port before starting a preview and preserve
pre-existing services. Stop the preview before running a production build; both use
the native `.next` directory.

```sh
npm run lint
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1 --port 3107
```

Stop task-owned previews with Ctrl+C. No backend, account or camera permission is required.
No credentials belong in this repository or its environment examples.

## Configure the public contact and search metadata

Copy `.env.example` to an ignored `.env.local` and configure these server-side settings
before building. Restart the development server after environment changes. Production
metadata and contact links are generated at build time; rebuild before release.

- `CONTACT_URL`: defaults to the project-supplied Instagram channel,
  https://www.instagram.com/lacontratech.c.a/ (`@lacontratech.c.a`). Replace only with a confirmed corporate
  channel. A WhatsApp URL such as an approved `https://wa.me/` link automatically changes
  the button label. Official email, telephone and Instagram details are maintained
  in `companyContact` in `src/lib/site-config.ts` and remain visible independently
  of the configurable inquiry channel. Email uses `mailto:` and telephone uses `tel:`;
  these open the visitor's configured applications without sending a message or placing a call automatically.
- `SITE_URL`: the confirmed HTTPS origin, with no path, credentials, query or fragment.
  Leave empty for local previews. Empty disables indexing, omits canonical/social URLs,
  returns an empty sitemap and disallows crawling in robots.txt. Once set, canonical,
  OpenGraph/Twitter image links, `/sitemap.xml` and `/robots.txt` use that origin.
- `NEXT_PUBLIC_COMPANY_NAME`: retained from the initial scaffold for compatibility;
  visible legal branding remains the supplied La Contra Tech, C.A. identity.

Contact/site URLs reject non-HTTPS protocols, credentials, custom ports and literal or
reserved local hosts. Invalid configuration stops the build rather than publishing
an unsafe link. The URL checks do not verify ownership or DNS: the operator must confirm
the channel and public domain. The site does not submit forms or send messages itself.

The original social card is available at `/social-image` as a 1200 by 630 PNG. The
configured origin is required for absolute sharing metadata. No deployment is implied.

## Structure and interaction

- `src/app`: App Router entry, metadata, robots, sitemap and social card.
- `src/components/sections`: Hero; Desarrollo (six services); Pendiente, UrbanAI and
  Abel; Proceso (four steps); Empresa (engagement options and company); Contacto.
- `src/components/demos/PendienteDemo.tsx`: synthetic scenarios and optional playback.
- `src/components/Navigation.tsx`: mobile disclosure, Escape/focus recovery and scroll indicator.
- `src/components/MotionController.tsx`: pause control, reduced motion and hidden-section lifecycle.
- `src/lib/site-config.ts`: public contact/origin validation and shared link data.
- `src/app/globals.css`: supplied design system, responsive layouts and CSS animation.
- `public/assets`: original local SVG artwork, preserved without modification.
- `public/branding`: owner-supplied corporate PNG originals, lossless transparent web
  crops and provenance notes; faithful SVG vectorization remains pending.
- `src/components/branding/CompanyLogo.tsx`: shared official logo with white/dark
  variants; routes and image dimensions live in `src/lib/branding.ts`.

The content sections render on the server; only navigation, motion preferences
and demo state require client JavaScript. Product information and contact remain available
without JavaScript. The mobile navigation expands into normal links in that mode.

Use the scenario tabs with a pointer or Left/Right, Home and End. Tab enters the selected
scenario and then its description. Switching tabs stops playback. Playback is opt-in,
pauses outside the viewport or in a hidden tab, and follows the page motion control.
Operating-system reduced motion disables automatic playback and preserves static scenes.
The commercial reading order is hero, services, products, process, engagement options,
company and contact. On mobile the message and service/contact actions precede the
animated brand scene. The original `#desarrollo` anchor remains inside services;
new navigation uses `#servicios`, `#productos` and `#como-trabajamos`.
Each service leads to contact. The three contact topics open the same configured public
channel; no form submission, stored request or message delivery is implied by a click.
**Conoce Pendiente** in the overview and **Visitar página de Pendiente** in its section
open the owner-supplied product website, https://pendiente-web.vercel.app/, in a new tab.
The separate **Consultar sobre Pendiente** action still leads to company contact.
Inactive descriptions use native hidden-until-found after hydration where supported,
with a normal hidden fallback and selection synchronized on find-in-page.

## Commercial boundaries

Pendiente is preparing for controlled pilots; UrbanAI is a development vision for
mobility analytics with human review; Abel is research and prototyping. These are
commercial illustrations, not live footage, automatic fines, deployment results or
proven safety features. No customers, certifications, investment amounts or production
performance claims are invented. The company supplied its official email, telephone
and Instagram account for this website. External channel availability and the
visitor's configured mail/telephone applications remain outside the website's control.

Copyright La Contra Tech, C.A. Intellectual property of Gabriel Palmar. The original
artwork notices identify ownership; they do not prevent copying.
