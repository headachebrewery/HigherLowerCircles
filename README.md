# Higher · Lower · Circles

A **Higher/Lower guessing game built on the [Circles](https://aboutcircles.com) web of trust.**

Two real Circles avatars face off. The left one's "trusted by" count is shown; you guess
whether the right one is trusted by **more** or **fewer** people. Guess right and the chain
continues — keep your streak alive as long as you can.

It's a Circles [embedded mini-app](https://docs.aboutcircles.com/miniapps/what-are-circles-mini-apps):
it runs inside the Circles host, and when you're connected your own avatar gets shuffled into
the deck so you can see how your trust count stacks up against the network.

## Why this uses Circles meaningfully

The whole game is the Circles trust graph. In Circles, value flows between people through
**trust** — when you trust someone you accept their personal currency, so an avatar's
**`trustedBy`** count is a genuine measure of standing in the network. That count is the
number players guess on.

- **Deck** — real Circles avatars (humans and groups) on Gnosis Chain, harvested from the
  live indexer at `rpc.aboutcircles.com` via [`@aboutcircles/sdk`](https://www.npmjs.com/package/@aboutcircles/sdk)'s
  profile API (`sdk.rpc.profile.searchProfiles` + `getProfileView`).
- **Avatar images** — resolved on demand from each profile's IPFS CID
  (`sdk.rpc.profile.getProfileByCid`).
- **The connected user** — read from the host via
  [`@aboutcircles/miniapp-sdk`](https://www.npmjs.com/package/@aboutcircles/miniapp-sdk)
  (`onWalletChange`) and folded into the deck with a live `getProfileView` lookup.

## Tech stack

Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind v4 · shadcn/ui · pnpm — built on the
official [`aboutcircles/embedded-miniapp-boilerplate`](https://github.com/aboutcircles/embedded-miniapp-boilerplate).

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Outside the Circles host the wallet stays "Not connected" (by design — the host is the wallet
UI); the game is fully playable from the static deck. To play with your own avatar folded in,
open it inside the host.

```bash
pnpm build        # production build
pnpm lint         # ESLint
pnpm gen:deck     # regenerate lib/deck.ts from the live Circles indexer
```

## Test inside the Circles host

The [Circles playground](https://circles.gnosis.io/playground) iframes any HTTPS URL:

1. Deploy to a public HTTPS URL (e.g. a Vercel preview deploy).
2. Open `https://circles.gnosis.io/playground?url=<your-deploy-url>`.
3. The host injects your Safe address, the header badge flips, and your avatar joins the deck.

`next.config.ts` ships a `Content-Security-Policy: frame-ancestors` header allowing
`*.gnosis.io` and `*.vercel.app` so the iframe can load.

## Project layout

```
app/
  page.tsx                 The game (home)
  about/page.tsx           How it works
components/
  game/
    HigherLowerGame.tsx    Game state machine (start -> play -> reveal -> game over)
    AvatarCard.tsx         Avatar card with lazy IPFS image + animated count
  layout/ wallet/ ui/      Shell, header, wallet provider, shadcn primitives
lib/
  deck.ts                  Curated deck of real Circles avatars (generated)
  circles.ts               Client helpers over @aboutcircles/sdk (image + trust lookups)
  nav.ts utils.ts
scripts/
  gen-deck.mjs             Regenerates lib/deck.ts from the live indexer
```

## License

MIT
