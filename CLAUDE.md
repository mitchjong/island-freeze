# Island Freeze Website

Business website for **Island Freeze**: frozen cocktail machines for bars and resorts, based in Aruba, meant to be franchised later.

## Stack
Next.js 16 (App Router), React 19 + TypeScript, Tailwind CSS v3. Hosted on Vercel (`island-freeze.vercel.app`); a push to `main` deploys.

## Pages
`/`, `/system`, `/about`, `/partner`

## Brand ("Wave", chosen 2026-12-16)
- Palette in `tailwind.config.ts`: night, deep, blue, lagoon, mint, gold, orange, coral. The old teal/navy look is retired.
- Font: Jost (open license, file in `app/fonts`).
- Art in `public/brand/`. Full Brand Profile Guide is in Dropbox under `Island Freeze Slushy Machines/Brand`.
- White text only on night or deep, or large text on blue. Never small white text on mint, gold or orange.

## Content rules
- Confirmed flavors: Margarita and Mango Margarita only. No other flavors, no drinks or fruit in artwork.
- The cup is a design, not yet ordered.
- No unit economics beyond the "about 70%" target. No sales claims before a machine is live.
- Contact address is in `lib/site.ts`. `islandfreeze.com` is NOT ours; we own `island-freeze.com`.
