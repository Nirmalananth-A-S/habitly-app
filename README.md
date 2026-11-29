# Habitly — Habit Tracker

A responsive habit-tracking experience built with React, Vite and plain CSS. Habitly includes a public marketing page and an interactive **My Habits** dashboard.

## Tech stack

- React with functional components and hooks
- Vite
- JavaScript (ES modules)
- React Router DOM
- Plain CSS with reusable design tokens
- Lucide React icons
- Local JSON seed data and a small asynchronous service layer
- `localStorage` for demo persistence (no backend required)

## Run locally

Requirements: Node.js 20.19+ (or a current supported Node.js LTS) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The landing page is `/` and the habit dashboard is `/app`.

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Features

- Responsive landing page with header, hero, three feature cards, fictional sample testimonials, three sample pricing plans and footer
- `/app` dashboard with local sample habits
- Search by habit name or description
- Combined category, completion-status and frequency filters
- Recently added, oldest, A–Z and Z–A sorting
- Add habits with field-level validation
- Mark a habit done or not done for the current local calendar day
- Delete a habit and undo the deletion for five seconds
- Loading skeleton, first-time empty state, no-results state and retryable error state
- Shared accessible toast feedback
- Keyboard focus styles, semantic controls and reduced-motion support
- `localStorage` persistence between refreshes

## Error-state demonstration

Open `/app?demoError=1` to force the initial mock request to fail. Select **Try again** to retry without the demonstration failure flag; the habits should load normally.

## Project architecture

```text
src/
├── app/                         # Router and application composition
├── components/ui/               # Shared UI primitives
├── context/                      # Shared toast provider
├── data/                         # JSON seed records and landing content
├── features/
│   ├── landing/                  # Landing page and sections
│   └── habits/                   # Dashboard, components, hook, service, utils
└── styles/                       # Tokens, reset, global and feature styles
```

## Data and persistence

The initial habit records live in `src/data/habits.json`. The mock service adds a short asynchronous delay and reads/writes the browser's `localStorage`. Completion is derived from `completedDates` using a local `YYYY-MM-DD` key; no separate `isDoneToday` field is stored.

To reset the demo data, clear the `habitly.habits.v1` item from browser local storage and refresh.

## Design decisions

Habitly uses a warm off-white canvas, deep botanical green, soft sage accents and generous spacing to make the experience feel calm rather than demanding. Manrope is used for display headings and DM Sans for interface text. The landing page is expressive and spacious, while the dashboard is more compact so search, filters and habit actions remain easy to scan. The sample testimonials and pricing are explicitly illustrative and do not represent real customers or checkout offers.

## Testing checklist

Manually verify `/`, the primary CTA, `/app`, search, combined filters, sorting, add validation, completion toggling, delete/undo, `/app?demoError=1` and Retry. Check keyboard-only operation and widths around 320px, 768px and 1024px. Run `npm run build` before deployment.

## UX reflection

The dashboard distinguishes a genuinely empty habit list from a search that returns no matches, so users always have a relevant next action. Deletion is reversible for five seconds to reduce the cost of accidental clicks. Search, filters and sorting are derived from the source list instead of mutating it, keeping the underlying habit data stable while people explore their routines.

## Deployment

Deploy the repository to Vercel or Netlify using the Vite preset. Build command: `npm run build`. Output directory: `dist`. Ensure the host rewrites application routes to `index.html` so refreshing `/app` works.
