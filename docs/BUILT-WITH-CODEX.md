# Built With Codex

## 28 August 2026

### Prompt 1

The initial prompt specified the full product brief, technology choices, service routes, accessibility requirements, deterministic rules engine, four generated illustrations, test journeys, and deployment expectations.

### Codex Contribution

- Inspected the design token document, Vercel interface guidelines, learner license research PDF, and HTML visual reference.
- Confirmed the research findings about missed validation feedback, unclear relation wording, a hidden same-address option, and difficult document uploads.
- Scaffolded the strict Next.js 15 project and began the versioned rules data layer before any product UI.

### Human Changes

- The designer supplied the visual reference HTML, research PDF, token document, and illustration prompts.

This log is updated as each section is implemented.

## 29 August 2026

### Prompt 2

The follow-up requested a centred Civic Portal masthead, a national welcome hero with state-aware data, a revised four-column service bento, Sarathi and Vahan provenance, a real national-highway map, expanded Golden Hour actions, realistic synthetic records, consistent card heights, lighter heading weights, and a modern civic footer.

### Codex Contribution

- Rebuilt the masthead, landing hero, bento order, service notices, footer, and Golden Hour emergency state against the existing token system.
- Kept Parivahan Sewa nationally framed while connecting the existing state selector to complete Delhi and Karnataka landing data.
- Replaced the initial world-dataset outline after review with the official Survey of India 1:16 million external-boundary vector, simplified locally without changing the official outline, and rendered eleven selectable national highways through `@visx/geo`.
- Removed the state-specific highway toggle so the corridor visualisation always represents the national network.
- Added and repaired Playwright coverage for state data, assisted routing, learner keyboard operation, challan payment, vehicle transfer, DigiLocker, Golden Hour offline use, and axe checks.
- Kept the landing route at 173 kB first-load JavaScript after adding the map library and local official vector.

### Human Changes

- The designer clarified that Delhi and Bengaluru were data coverage targets, not hero or map navigation choices, and required the map to use India-standard official boundaries.

### Prompt 3

The next review asked for simpler vehicle-page language, the complete Vahan service catalogue, a less crowded landing hero, official local logo assets, state-matched Delhi and Karnataka expressway photography, a completed national-highway chooser, a modern contact page, Karnataka and signed-out defaults, a generated car and tricolour favicon, deployment, and a fix for the map hydration warning.

### Codex Contribution

- Replaced the vehicle hub title with plain public-service language and connected the hub to the same 19-item Vehicle and registration catalogue used by All Services.
- Removed the local office, learner fee, and next slot tiles from the hero so the welcome, service search, and primary artwork have more space.
- Mapped the supplied State Emblem asset into the masthead and footer, and replaced footer text plates with the supplied MoRTH, Digital India, DigiLocker, and NHAI image assets.
- Added state-aware road project cards for Karnataka and Delhi using the supplied local WebP files and official project references.
- Added a twelfth national-highway cell showing 657 additional highways from the Ministry's published total of 668.
- Fixed the map hydration warning by serialising projected SVG point coordinates to stable decimal strings on both server and client.
- Rebuilt the contact page with working official email, phone, address, and source links, and added Contact to desktop and mobile navigation.
- Set fresh visits to Karnataka and retained a signed-out initial account state. State choice now persists in both browser storage and a first-party cookie.
- Used Magnific Recraft V4.1 to generate a separate car and tricolour app icon, then derived the 192px, 512px, and Next.js favicon assets from one source image.
- Extended Playwright coverage for the 19-card vehicle catalogue, fresh defaults, state-aware road projects, contact channels, and the removed hero facts.
- Added the OpenNext Cloudflare adapter after the first Sites publish built Next.js successfully but rejected the native Node output. A small packaging bridge exposes the same verified worker at Sites' required `dist/server/index.js` path while preserving Next.js 15.

### Human Changes

- The designer supplied the State Emblem, footer institution marks, replacement landing illustrations, service tile art, and Delhi and Karnataka road-project photographs.
- The designer specified the plain-language direction, national rather than city-level framing, default state, contact requirement, and favicon concept.
