# Parivahan Sewa Revamp

An independent Build What Moves India prototype that reorganises transport services around citizen situations. It is not affiliated with the Ministry of Road Transport and Highways or any government body.

The rules engine owns eligibility, fees, blockers, and lead times. The language assistant only routes requests, explains deterministic verdicts, and drafts text.

The landing page is national. State context is inferred or changed through the state and language control, with complete service data for Delhi and Karnataka and clearly labelled fallback guidance elsewhere. The national-highway visualisation uses the Survey of India 1:16 million official external-boundary vector and traces eleven national corridors locally with `@visx/geo`.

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

All people, vehicles, documents, payments, and cases are synthetic. See `/about/mocked` in the running application for the complete disclosure.

The India outline is derived from the free Survey of India vector published for website use. Route paths are generalised city-centroid lines for context, not navigation geometry.
