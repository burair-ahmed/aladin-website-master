This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev

```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Food photography workflow

Original Tanveer food-photography files live outside the public web root in `asset-sources/tanveer-food-photography`. The checked-in manifest maps each supplied master to its verified dish name, menu section, accessible alt text, public slug and crop focal point.

The processor supports TIFF, JPEG and PNG masters. It applies source orientation, converts embedded colour profiles to sRGB where possible, strips source metadata, avoids upscaling, and writes optimized AVIF and WebP derivatives to `public/assets/food-photography`.

Install the image dependency and rebuild or verify the derivatives with:

```powershell
python -m pip install -r scripts/requirements-images.txt
pnpm assets:food
pnpm assets:food:check
```

Do not serve TIFF files directly or edit supplied masters. See `asset-sources/tanveer-food-photography/README.md` before replacing the current delivery with higher-resolution TIFF originals.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
