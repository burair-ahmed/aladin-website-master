# ALADIN’S By Tanveer Ahmed — Developer Handoff

## Project setup

- Framework: Next.js App Router, TypeScript and Tailwind CSS, with scoped CSS modules for page and feature styling.
- Package manager: pnpm.
- Current local runtime: Node.js `v24.18.0` and pnpm `11.16.0`.
- Install: `pnpm install --frozen-lockfile`
- Develop: `pnpm dev`
- Lint: `pnpm lint`
- Type-check: `pnpm typecheck`
- Build: `pnpm build`

## Routes and feature state

Public routes are `/`, `/our-story`, `/menu`, `/franchise`, `/contact`, `/aladin-foods`, `/media`, and the approved `/media/[id]` detail routes. `/products` permanently redirects to `/aladin-foods`. `/canteen` is intentionally hidden through `SHOW_CANTEEN = false` and currently returns the custom 404 experience.

Aladin Foods is data-driven from `src/data/aladin-foods-products.ts`. It keeps approved originals alongside derived transparent WebP presentation assets, with shared range and stage components under `src/features/aladin-foods/`.

Media & Moments is driven by `src/data/media-items.ts`, rendered through `src/features/media/`, and currently uses the `MANUAL_APPROVED` model. Only complete, published, rights-confirmed records with approved local posters and original-source links are exposed. `media-adapter.ts` defines the future moderated Instagram, TikTok and YouTube adapter boundary; API imports must remain candidates until editorial, rights, poster and source approval is complete.

The Franchise page is approved and frozen. Its page, content, imagery, final CTA, layout and styling must not be changed without explicit approval. The Homepage hero, GSAP/Motion/Lenis choreography, steam/heat treatment, Signature Dishes and section order are also approved and protected; use regression checks before accepting shared changes.

## Environment and deployment safety

No environment variables are required for the current manual Media mode. `.env.example` documents optional future server-only names: `INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_BUSINESS_ACCOUNT_ID`, `YOUTUBE_API_KEY`, `YOUTUBE_CHANNEL_ID`, `YOUTUBE_UPLOADS_PLAYLIST_ID`, `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, and `TIKTOK_ACCESS_TOKEN`. Never commit values or expose credentials through `NEXT_PUBLIC_` variables.

The linked Vercel project is `website` in the `usama90` team/scope. The current production domain, production aliases, DNS, cPanel and client live website must not be changed during handoff. Normal development should use feature branches and preview deployments, complete QA, and obtain explicit approval before any production promotion.
