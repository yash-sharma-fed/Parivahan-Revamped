# Built With Codex

## 28 August 2026

### Prompt 1

The initial prompt specified the full product brief, technology choices, service routes, accessibility requirements, deterministic rules engine, four generated illustrations, test journeys, and deployment expectations.

### Codex Contribution

- Inspected the design token document, Vercel interface guidelines, learner licence research PDF, and HTML visual reference.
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
