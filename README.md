# Forge UI

Angular component library — a stripped-down, rebranded fork of [spartan](https://github.com/goetzrobin/spartan)
kept to **just the components**.

Two layers, one package:

- **Brain** (`brn`, `Brn*`) — headless, accessible behaviour primitives. No styling at all.
- **Helm** (`hlm`, `Hlm*`) — Tailwind-styled components built on the brain layer.

Both ship from the single `@forge-ui` entry point, so a component and the primitive underneath
it are one import apart.

## Quick start

```bash
npm install                 # install deps
npm run build               # build the library and the showcase with Nx
npm run serve:showcase      # the docs app, with a live example per component
npm test                    # Jest unit tests over pure helpers
```

## Using the components

The showcase app is the usage guide: every component has live examples, an API table, guidance
and accessibility notes. Run `npm run serve:showcase` and browse it, or read
**[SHOWCASE.md](./SHOWCASE.md)** for the shape of the API.

## Repo layout

```
apps/forge-ui/src/lib/brain/    headless primitives  (Brn*)
apps/forge-ui/src/lib/helm/     styled components    (Hlm*)
apps/forge-ui/src/lib/styles/   the design tokens and the type scale
apps/showcase/                  the documentation app
tests/                          Jest unit tests (pure helpers, no DOM)
```

## Testing

Testing is deliberately minimal: **Jest** unit tests over pure helpers and utilities only
(`tests/*.spec.ts`) — no DOM or component rendering. Components are verified in a browser
against the showcase instead.

## Provenance

Derived from spartan (MIT), keeping its two-layer `brain` / `helm` split and its `brn` / `hlm`
prefixes. CSS custom properties and utilities are rebranded `spartan-* → forge-*`. All
non-component infrastructure (Storybook, CLI, MCP, tRPC, e2e, Verdaccio, release tooling) was
removed. See [LICENSE](./LICENSE).
