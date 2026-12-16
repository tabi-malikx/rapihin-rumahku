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

## Configuration
Set these environment variables on the host (see `.env.example`); never commit real values:
- `SERPER_API_KEY` — Google Images search via Serper
- `ACCESS_CODE` — protects the online product database

## Privacy note
This public snapshot has all bank details, client details, access codes and API keys completely removed. Bank/account fields in the invoice section are placeholders in this copy; the live deployment uses its own private values.

Built by Muhammad Tayyab ([@tabi-malikx](https://github.com/tabi-malikx)).
