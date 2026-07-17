# HandoffReady

> Ship designs developers can build with confidence.

HandoffReady is a local-first design handoff checklist workspace for designers and frontend teams. It turns handoff quality into a visible, reviewable standard across responsive behaviour, component states, accessibility, design tokens, assets, developer notes, and approvals.

## Highlights

- Polished landing page and responsive SaaS workspace
- Guided, Zod-validated project creation
- 150+ default checklist prompts across 10 categories
- Deterministic weighted readiness score and critical blockers
- Searchable, filterable checklist with statuses, priorities, custom items, and N/A states
- Local demo project with eight mock screens, annotations, tokens, assets, notes, comments, activity, and approvals
- PNG/JPG/WEBP screen uploads stored in IndexedDB (10 MB limit)
- Click-to-place numbered screen annotations
- Design token tracking with CSS, JSON, and Tailwind exports
- Asset readiness tracking and CSV export
- PDF handoff report, project JSON backup, checklist CSV, PNG summary, and GitHub issue Markdown
- Local settings, light/dark themes, reduced motion, and configurable readiness threshold
- Hash-based routing for reliable static-host refreshes
- No account, backend, paid API, secret, or cloud database

## Screenshots

Add product screenshots here after deployment:

- `docs/landing.png`
- `docs/dashboard.png`
- `docs/checklist.png`
- `docs/report.png`

## Tech stack

React 19, Vite, TypeScript, Tailwind CSS, React Router DOM, Lucide React, Framer Motion, React Hook Form, Zod, jsPDF, html2canvas, Vitest, and React Testing Library.

## Install and run

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite. No `.env` file is required.

## Commands

```bash
npm run dev      # local development
npm run lint     # ESLint
npm run test     # deterministic unit and component tests
npm run build    # TypeScript check and production build
npm run preview  # preview the production build
```

## Project structure

```text
src/
├── components/       Reusable UI, common, and project components
├── context/          Local application state and persistence
├── data/             Checklist definitions and demo project
├── hooks/            Project lookup hooks
├── layouts/          Responsive application shell
├── pages/            Landing and workspace routes
├── storage/          IndexedDB image storage
├── test/             Test environment setup
├── types/            TypeScript domain models
├── utils/            Scoring, validation, filtering, and exports
├── App.tsx            Route map
├── index.css          Design system and responsive styles
└── main.tsx           Application entry point and error boundary
```

## Readiness methodology

HandoffReady scores every applicable checklist item within its category, then combines category scores using configured weights. The built-in model emphasizes responsive coverage, component states, empty/loading/error states, design tokens, accessibility, assets, developer notes, and final review. Weights are normalized to 100%, so the score remains stable even when templates change category composition. Not-applicable items are excluded.

A project is only fully `Ready` when:

1. Its score meets the configured threshold (90% by default).
2. No incomplete critical checklist items remain.
3. Designer, developer, product manager, and accessibility reviewer approvals are all approved.

Labels below the final gate are `Almost ready`, `Needs attention`, and `Not ready`.

## Checklist categories

Responsive Design; Component States; Empty, Loading, and Error States; Typography; Colour Tokens; Spacing and Layout; Assets; Accessibility; Developer Notes; and Final Review.

## Export options

- PDF handoff report (jsPDF + html2canvas, loaded only when requested)
- Project JSON backup
- Checklist CSV
- Asset CSV
- Token JSON, CSS, and Tailwind configuration
- GitHub issue Markdown (copy or `.md` download)
- PNG readiness summary

## Privacy and local-first architecture

Project data and preferences are saved to `localStorage`. Uploaded screen files are written to IndexedDB. Assignments, comments, notifications, and activity simulate collaboration on the current device; they are not synchronized or real-time. Clearing browser storage deletes local work, so export JSON backups regularly.

## Testing

The Vitest suite covers weighted scoring, category completion, critical blockers, approval gating, status labels, file validation, project backup validation, checklist filters, GitHub Markdown, CSV, token CSS/Tailwind exports, and the project creation form.

## Deployment

Run `npm run build` and deploy the generated `dist/` directory.

- **Vercel:** import the repository, use `npm run build`, output `dist`.
- **Netlify:** use the included `netlify.toml`, or set build to `npm run build` and publish to `dist`.
- **GitHub Pages:** run the build in Actions and publish `dist`. Hash routing and Vite’s relative asset base avoid server rewrite requirements.

## Limitations

- Collaboration is local-only; there is no live sync, identity, or permissions system.
- Screen comparison is represented by versions and duplicate flows; it is not a pixel-diff editor.
- Markdown notes are stored as text; rich authoring and a full Markdown editor are outside this version.
- JSON project backups can be exported. A guarded restore UI is a planned follow-up; import validation utilities are already tested.
- HandoffReady does not connect to GitHub or inspect Figma files directly.

## Roadmap

- Guarded project-backup restore interface
- Saved custom checklist template manager
- Side-by-side screen version diff
- Rich Markdown notes and comment threads
- Optional encrypted file-based workspace sharing
- Checklist virtualization for very large custom templates

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Changes should preserve local-first behaviour, deterministic scores, accessible controls, strict TypeScript, and passing lint/tests/build.

## Licence

MIT — see [LICENSE](LICENSE).

## Disclaimer

“HandoffReady helps teams structure and review design handoffs. It does not automatically inspect Figma files, source code, or accessibility compliance unless the user manually provides the required information.”
