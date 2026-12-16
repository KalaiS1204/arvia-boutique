# ARVIA BOUTIQUE

A responsive React + Vite boutique catalogue with category routes, search, product image galleries and WhatsApp enquiries.

## 1. Install
Install Node.js LTS, open this folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## 2. Original logo
The exact logo uploaded in the conversation is stored at:
`public/brand/arvia-logo.webp`
Do not replace it unless the owner supplies a newer official logo.

## 3. Product photographs
Supplied image files are copied unchanged into `public/products/` as `uploaded-photo-01.webp` through `uploaded-photo-14.webp`. Their current assignments are in `src/data/products.js`. Review the product cards and, if any photo is assigned to the wrong product, edit only that file's `images` array.

Products 09–14 currently show a neutral placeholder because their individual photographs were not available as uploaded image files in this project. To add one later:
1. Copy the original photo into `public/products/`, e.g. `product-09-1.jpg`.
2. Open `src/data/products.js`.
3. Set that product's `images` to `["/products/product-09-1.jpg"]`.
4. Save. No component changes are needed.

For two photos use both paths in the array, e.g. `images: ["/products/product-09-1.jpg", "/products/product-09-2.jpg"]`.

## 4. WhatsApp
Product buttons open a pre-filled WhatsApp message for +91 6383380594. No checkout, payment gateway, or automated tracking is simulated.

## 5. Build and deploy
```bash
npm run build
```
The production site is generated in `dist/`. Push the project to GitHub, import it in Vercel, use build command `npm run build` and output directory `dist`. `vercel.json` includes SPA routing rewrites.

## Notes
- Prices and product names are maintained in `src/data/products.js`.
- Categories, search, navigation and product image carousel are functional.
- Contact options and availability are handled through WhatsApp.
