# YaMbele Network

Static website (German), built with [Astro](https://astro.build) from the "YaMbele Network – Website V3 (Lean Plan)" design. Output is plain HTML/CSS plus a few small scripts, so it deploys to any static host.

Needs Node ≥ 22.12.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

## Structure

- `src/pages/` — one file per page (`index`, `ankommen-und-bleiben`, `ueber-uns`, `peer-netzwerk`, `so-funktionierts`, `fuer-betriebe`, `fuer-bewerber`) plus `impressum`, `datenschutz`, `satzung` stubs
- `src/layouts/Base.astro` — head, fonts (self-hosted via Fontsource, no Google Fonts), header, footer
- `src/components/` — `Header`, `Footer`
- `src/data/site.ts` — **every shared placeholder** (prices, deadline, entity names, register numbers, address, contact)
- `src/styles/global.css` — shared styles; page-only rules sit in each page's `<style is:global>`
- `src/scripts/` — `forms.ts` (form handling), `lang.ts` (DE/EN toggle on the applicants page; `?lang=en` deep-links)

Unfilled values render as highlighted `[placeholders]` (class `ph`). To list what is still open: `grep -o 'class="ph">[^<]*' -r dist`.

## Forms

The three forms (contact, applicant, supporter) validate in the browser and show a thank-you message, but **send nothing yet**. Wire them up in `src/scripts/forms.ts` (see the TODO) and set the forms' `action`.

## Before launch

- Confirm prices (`[2.400 €]`, `[7.500 €]`, `[150 €]`) after the January price test, and the reservation deadline (`[28. Februar 2027]`) — in `src/data/site.ts`.
- Fill in names of Verein and UG, registers, board / management, address, contact in `src/data/site.ts`.
- Name the external complaints office.
- Write the Impressum, Datenschutzerklärung and Satzung pages; have contracts, terms and the Verein/UG separation reviewed (legal and tax).
- Only real numbers: replace `[x]` placeholders with documented values; show the Gütezeichen logo only after it is awarded; name reference facilities only with written consent; check the WHO safeguard list.
- Replace photo placeholders with real photos (with written consent); add an `og:image`, set `site` in `astro.config.mjs`, and add a sitemap.
- Point the forms at a real endpoint (see above).
