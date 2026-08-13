# FoodSpin

An interactive, single-page food ordering UI built around a spinning dish carousel. Users browse meals by category (breakfast / lunch / dinner), spin through featured dishes, and move through a multi-step checkout flow — all rendered client-side with React and TypeScript.

## Features

- **Spin carousel** — dishes orbit a central hub; selecting one updates the featured plate, description, and accent color.
- **Meal categories** — filter the menu by breakfast, lunch, or dinner.
- **Cart & checkout** — add-to-cart, cart review, address, payment, and confirmation steps via a guided `CheckoutSteps` flow.
- **Reduced-motion aware** — the carousel respects `prefers-reduced-motion` and disables drag/spin animation accordingly.
- **Accessible by default** — skip-link, `aria-current` step indicators, and semantic landmarks throughout.

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for dev server and build
- CSS Modules for component-scoped styling
- React Context (`CartProvider`, `CheckoutProvider`) for cart/checkout state
- [oxlint](https://oxc.rs/) for linting

## Project Structure

```
src/
├── assets/          # dish photography, icons
├── components/
│   ├── checkout/    # cart, address, payment, confirmation panels
│   ├── layout/      # header, footer, container
│   ├── spin/        # spin wheel, stage, dish details
│   └── ui/          # buttons, cards, cart indicator
├── data/            # static dish + checkout flow data
├── hooks/           # useInView, useReducedMotion, useSpinCarousel
├── lib/             # orbit math helpers
├── sections/        # page-level composition (Hero)
├── state/           # cart & checkout context providers
├── styles/          # global styles
└── types/           # shared TypeScript types
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Develop

```bash
npm run dev
```

Starts the Vite dev server with hot module reload.

### Build

```bash
npm run build
```

Type-checks (`tsc -b`) and produces a production build in `dist/`.

### Preview

```bash
npm run preview
```

Serves the production build locally.

### Lint

```bash
npm run lint
```

## License

Private / unlicensed.
