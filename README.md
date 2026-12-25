# Rapihin Rumahku

Live: https://rapihin-rumahku.netlify.app/

A Bahasa Indonesia-first (English switch) web app for a building construction and interior contractor in Indonesia, to make quotation / RAB documents and invoices easily, without leaving the app.

## Features
- Type a product plus brand (for example: socket + Broco) and get in-app catalog cards plus Google image suggestions inside the app; one tap puts the product and picture into the document
- Default document: Nama | Tipe/Merek | Gambar, exported to PDF and Excel
- Prices are completely optional and off by default; no PPN/tax anywhere
- Pictures always fit at their natural shape, never stretched or squashed
- 70-product Indonesian catalog with synonyms and suggested type/brand; custom products with picture gallery and own-photo upload
- Separate Invoice Penagihan section with its own button and tab: manual numbers, auto-calculated totals, discount and grand total, PDF/Excel export
- Installable PWA; selections auto-save locally and can sync to an online database (Netlify Blobs) for reuse across devices

## Tech
Static HTML/CSS/JS front end, Netlify Functions for image search (Serper Google Images) and the product database (Netlify Blobs).

## Running locally
Install dependencies, then run the site with the Netlify CLI so the functions in `netlify/functions/` work alongside the static front end:

```bash
npm install
npx netlify dev
```

Opening `index.html` directly (or serving the folder with a plain static server) shows the interface, but image search and the online product database will not work, because both go through Netlify Functions.

## Project structure
- `index.html` — the whole front end (quotation/RAB builder and invoice section)
- `netlify/functions/images.mjs` — product image suggestions
- `netlify/functions/products.mjs` — online product database (Netlify Blobs)
- `manifest.webmanifest` / `sw.js` — installable PWA setup
- `netlify.toml` — publishes the repository root and registers the functions folder
- `package.json` — the `@netlify/blobs` dependency used by the product database function
- `ASSETS.md` — binary files (product photos, logo and PWA icons under `assets/`) that are not included in this snapshot, so a fresh clone will show missing images until they are supplied

## Configuration
Set these environment variables on the host (see `.env.example`); never commit real values:
- `SERPER_API_KEY` — Google Images search via Serper
- `ACCESS_CODE` — protects the online product database

## Privacy note
This public snapshot has all bank details, client details, access codes and API keys completely removed. Bank/account fields in the invoice section are placeholders in this copy; the live deployment uses its own private values.

Built by Muhammad Tayyab ([@tabi-malikx](https://github.com/tabi-malikx)).
