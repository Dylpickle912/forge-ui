# Forge UI

Angular component library — a stripped-down, rebranded fork of [spartan](https://github.com/goetzrobin/spartan)
kept to **just the components**.

Two layers:

- **`@forge-ui/ore`** — headless, accessible behavior primitives (prefix `ore`).
- **`@forge-ui/frg`** — Tailwind-styled components built on Ore (prefix `frg`).

## Quick start

```bash
bun install          # install deps
bun run build        # build both libraries with Nx (ng-packagr)
bun run test         # run basic unit tests (Jest, no DOM)
```

## Using the components

See **[SHOWCASE.md](./SHOWCASE.md)** — the usage guide with install steps, the Tailwind preset wiring,
and copy-paste examples for the component API.

## Repo layout

```
libs/ore/   headless primitives  (@forge-ui/ore/*)
libs/frg/   styled components     (@forge-ui/frg/*)
tests/      basic Jest unit tests (pure helpers/utilities, no DOM)
```

## Testing

Testing is deliberately minimal: **Jest** unit tests over pure helpers/utilities only
(`tests/*.spec.ts`) — no DOM/component rendering. Run with `bun run test`.

## Provenance

Derived from spartan (MIT). Renamed `brain → ore`, `helm → frg`, and CSS `spartan-* → forge-*`.
All non-component infrastructure (docs app, Storybook, CLI, MCP, tRPC, e2e, Verdaccio, release tooling)
was removed. See [LICENSE](./LICENSE).
