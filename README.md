# Parivahan 2.0

An independent Build What Moves India prototype that reorganises transport services around citizen situations. It is not affiliated with the Ministry of Road Transport and Highways or any government body.

The rules engine owns eligibility, fees, blockers, and lead times. The language assistant only routes requests, explains deterministic verdicts, and drafts text.

The landing page is national. A fresh visit starts signed out with Karnataka selected, and the citizen can change state and language from the utility bar. Delhi and Karnataka have complete demonstration data, including state-matched road-corridor cards. Other states receive clearly labelled fallback guidance. The national-highway visualisation uses the Survey of India 1:16 million official external-boundary vector and traces eleven national corridors locally with `@visx/geo`. The final route cell links to the Ministry annual report and identifies the remaining highways from its published total of 668.

The vehicle hub and the Vehicle and registration filter use the same catalogue in `lib/services.ts`. This keeps all 19 Vahan-related cards consistent across both routes.

## State and Data

- Next.js route handlers under `app/api/` validate their inputs and outputs with Zod.
- Demo progress, selected citizen, payments, and issued documents stay in browser storage. This keeps the prototype usable without an account and prevents synthetic records from being presented as server data.
- The state choice is saved in browser storage and a first-party cookie so server-rendered pages and client navigation agree.
- A fresh browser starts signed out in Karnataka. Sign-in and journey state persist only after an explicit citizen action.
- No live Sarathi, Vahan, eChallan, DigiLocker, Aadhaar, payment, emergency, or insurer system is contacted.

## Run Locally

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run build
npm run test:e2e
npm run check:no-em-dash
```

Current verified production build size for the landing route is 174 kB first-load JavaScript. The complete Playwright screenshot run covers 24 routes at 390px and 1440px.

`npm run build` runs the standard Next.js 15 compiler, adapts its output for the Cloudflare runtime through OpenNext, and packages the verified worker under `dist/server/index.js` for Sites. `npm run build:next` is available when only the native Next.js output is needed. The Sites production publish uses the same OpenNext worker and local static asset bundle that are exercised in the local Workers preview.

All people, vehicles, documents, payments, and cases are synthetic. See `/about/mocked` in the running application for the complete disclosure.

The India outline is derived from the free Survey of India vector published for website use. Route paths are generalised city-centroid lines for context, not navigation geometry.

The masthead emblem and related-portal marks are supplied local assets. They link to official sites and do not imply endorsement. The separate app icon is an original monogram: a white P on the masthead navy with a single amber accent, kept deliberately plain so it stays legible at favicon sizes.
