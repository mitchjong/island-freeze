# Island Freeze Website

Business website for **Island Freeze**: frozen cocktail machines for bars and resorts, based in Aruba, meant to be franchised later.

## Stack
Next.js 16 (App Router), React 19 + TypeScript, Tailwind CSS v3. Hosted on Vercel (`island-freeze.vercel.app`); a push to `main` deploys.

## Pages
- `/` is for guests: drinks, cup, where to find us, Instagram. No machine economics here.
- `/bars` is for bar owners: free machine, roles, margin target, contact form.
- `/system`, `/partner` and `/about` redirect.

## Brand ("Wave", chosen 2026-12-16)
- Palette in `tailwind.config.ts`: night, deep, blue, lagoon, mint, gold, orange, coral. The old teal/navy look is retired.
- Font: Jost (open license, file in `app/fonts`).
- Logo (approved 2026-12-16): `public/brand/logo.svg`, name with lime and straw on a Night base. Teaser pages use this version without "Frozen Cocktails". Never put a country name on the machine; the country goes only on the souvenir cup. The old palm and wave logo is retired, also inside the `full-site-for-launch` tag: replace it there before launch.
- Yellow `#FFD23C` is the logo accent.
- Art in `public/brand/`. Full Brand Profile Guide is in Dropbox under `Island Freeze Slushy Machines/Brand`.
- White text only on night or deep, or large text on blue. Never small white text on mint, gold or orange.

## Content rules
- Confirmed flavors: Margarita and Mango Margarita only. No other flavors, no drinks or fruit in artwork.
- The cup is a 16 oz double-wall reusable souvenir cup; a design, not yet ordered.
- The 2-flavor machine leads; the 3-flavor machine is secondary.
- No unit economics beyond the "about 70%" target. No sales claims before a machine is live.
- Contact address and Instagram name (@island.freeze.aruba) are in `lib/site.ts`. `islandfreeze.com` is NOT ours; we own `island-freeze.com`.

## TEASER MODE (since 2026-12-16)
The live site is one "Coming soon" page. Do not show or mention the machine, cups, flavors or the bar offer until the owner says so.
The full site is saved in the local git tag `full-site-for-launch`.
