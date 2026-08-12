# Tanveer food-photography masters

This directory is the non-public home for the original photography supplied for the Aladin website. Keep masters here and publish only generated derivatives from `public/assets/food-photography`.

## Supported source files

- TIFF (`.tif`, `.tiff`), including large RGB or CMYK first-page masters
- JPEG (`.jpg`, `.jpeg`)
- PNG (`.png`)

The current delivery contains WhatsApp JPEG exports. When the matching TIFF masters arrive, copy them into this directory, update each `source` value in `assets.json`, and run:

```powershell
pnpm assets:food
pnpm assets:food:check
```

The processor applies EXIF orientation, converts embedded colour profiles to sRGB where possible, strips source metadata, never upscales, and produces AVIF and WebP derivatives plus a machine-readable inventory.

Do not overwrite or edit a supplied master. Use the manifest to change a public slug, label, placement, alt text, or crop focal point.
