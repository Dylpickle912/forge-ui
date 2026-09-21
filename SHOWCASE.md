# Forge UI — Component Showcase & Usage Guide

Forge UI is an Angular component library extracted from [spartan](https://github.com/goetzrobin/spartan).
It ships two layers you compose together, from one entry point:

| Layer | Prefix | What it is |
| ----- | ------ | ---------- |
| **Brain** (headless) | `brn` / `Brn` | Unstyled, accessible behaviour primitives (directives and components). Bring your own styling. |
| **Helm** (styled) | `hlm` / `Hlm` | Tailwind-styled components built on the brain layer. Ready to use. |

> The names come from upstream spartan and mean the same things there: the brain holds the
> behaviour, the helm is what you see.

The authoritative guide is the **showcase app**: every component has live examples, an API
table, do/don't guidance and accessibility notes. Run it with `npm run serve:showcase`. What
follows is the shape of the API, so the examples there read as expected.

---

## 1. Install

```bash
npm install
```

Peer dependencies for the styled layer: `tailwindcss` v4, `tailwind-merge`, `clsx`,
`class-variance-authority`.

## 2. Wire up Tailwind (styled layer only)

The `hlm` components are built on the design tokens and the type scale in the shipped
stylesheet, so import it after Tailwind:

```css
/* styles.css */
@import 'tailwindcss';
@import '@forge-ui/lib/styles/styles.css';
```

## 3. Import components

Everything is standalone and tree-shakeable, from a single entry point:

```ts
import { BrnButton, HlmButton } from '@forge-ui';
```

---

## 4. Example — Button

### Headless (Brain)

```ts
import { Component } from '@angular/core';
import { BrnButton } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [BrnButton],
  template: `<button brnButton [disabled]="false">Click me</button>`,
})
export class DemoComponent {}
```

`brnButton` gives you the disabled and accessibility behaviour — tabindex, `data-disabled`,
click suppression while disabled — with **no visual styling at all**.

### Styled (Helm)

```ts
import { Component } from '@angular/core';
import { HlmButton } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton],
  template: `
    <button hlmButton color="primary">Primary</button>
    <button hlmButton appearance="outline" color="error" size="sm">Delete</button>
    <button hlmButton appearance="ghost" color="success">Save</button>
    <a hlmButton appearance="link" color="info" href="#">Link</a>
  `,
})
export class DemoComponent {}
```

Appearance (`buttonVariants` cva): `flat · outline · ghost · link`.
Colors: `default · primary · error · success · warning · info`.
Sizes: `default · sm · lg · icon · icon-sm · icon-lg`.

---

## 5. The general pattern

Every component follows the same shape, so once you know one you know them all:

```ts
// 1. import the styled directive or component
import { Hlm<Name> } from '@forge-ui';
// 2. add it to a standalone component's `imports`
// 3. apply the `hlm<Name>` selector in the template
```

Need the behaviour only, for your own design system? Import the matching `Brn<Name>` primitive
instead — the styled layer is built on exactly that, so nothing is lost by dropping down.

A few components are assembled for you rather than left to compose (the Date Picker is a
popover, a trigger and a calendar wired together), because they are always the same pieces
wired the same way. The pieces stay exported for the unusual layout.

## 6. Available components

Browse the showcase for the current list and the status of each — it is generated from the
same data the library is, so it cannot drift. As of now that is 57 pages
across actions, forms, overlays, navigation, disclosure, data display, date and time, feedback,
layout and foundations: 47 built, 2 still undocumented, and 8 custom ones yet to come, marked
*not implemented*.

## 7. Runnable showcase app

The documentation app lives at `apps/showcase` — examples, usage and API tables per component,
with a theme switcher and a text-direction switcher for checking both. Run it with:

```bash
npm run serve:showcase
```
