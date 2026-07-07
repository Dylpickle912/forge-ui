# Forge UI — Component Showcase & Usage Guide

Forge UI is an Angular component library extracted from [spartan](https://github.com/goetzrobin/spartan).
It ships two layers you compose together:

| Layer | Package | Prefix | What it is |
| ----- | ------- | ------ | ---------- |
| **Ore** (headless) | `@forge-ui/ore` | `ore` / `Ore` | Unstyled, accessible behavior primitives (directives/components). Bring your own styling. |
| **Frg** (styled) | `@forge-ui/frg` | `frg` / `Frg` | Tailwind-styled components built on top of Ore. Copy-paste ready. |

> Rename map from upstream spartan: `brain → ore` (`brn → ore`, `Brn → Ore`) and `helm → frg` (`hlm → frg`, `Hlm → Frg`). CSS utility classes were rebranded `spartan-* → forge-*`.

---

## 1. Install

```bash
bun add @forge-ui/ore @forge-ui/frg
# peer deps (styled layer): tailwindcss v4, tailwind-merge, clsx, class-variance-authority, @ng-icons/core
```

## 2. Wire up Tailwind (styled layer only)

The `frg` components rely on utility classes defined in the shipped preset:

```css
/* styles.css */
@import 'tailwindcss';
@import '@forge-ui/ore/frg-tailwind-preset.css';
```

## 3. Import components — standalone, tree-shakeable

Every component is a **secondary entry point**, so you import only what you use:

```ts
import { OreButton } from '@forge-ui/ore/button';   // headless behavior
import { FrgButton } from '@forge-ui/frg/button';   // styled directive
```

---

## 4. Example — Button

### Headless (Ore)

```ts
import { Component } from '@angular/core';
import { OreButton } from '@forge-ui/ore/button';

@Component({
  selector: 'app-demo',
  imports: [OreButton],
  template: `<button oreButton [disabled]="false">Click me</button>`,
})
export class DemoComponent {}
```

`oreButton` gives you the accessibility/disabled behavior (tabindex, `data-disabled`,
click suppression when disabled) with **no visual styling**.

### Styled (Frg)

```ts
import { Component } from '@angular/core';
import { FrgButton } from '@forge-ui/frg/button';

@Component({
  selector: 'app-demo',
  imports: [FrgButton],
  template: `
    <button frgBtn variant="default">Primary</button>
    <button frgBtn variant="destructive" size="sm">Delete</button>
    <a frgBtn variant="link" href="#">Link</a>
  `,
})
export class DemoComponent {}
```

Variants (`buttonVariants` cva): `default · outline · secondary · ghost · destructive · link`.
Sizes: `default · xs · sm · lg · icon · icon-xs · icon-sm · icon-lg`.

---

## 5. The general pattern

Every component follows the same shape, so once you know one you know them all:

```ts
// 1. import the styled directive/component from its entry point
import { Frg<Name> } from '@forge-ui/frg/<name>';
// 2. add it to a standalone component's `imports`
// 3. apply the `frg<Name>` selector in the template
```

Need behavior only (custom design system)? Import the matching `@forge-ui/ore/<name>` primitive instead.

---

## 6. Available components

**Frg (styled, ~57):** accordion, alert, alert-dialog, aspect-ratio, autocomplete, avatar, badge,
breadcrumb, button, button-group, calendar, card, carousel, checkbox, collapsible, combobox, command,
context-menu, date-picker, dialog, drawer, dropdown-menu, empty, field, hover-card, input, input-group,
input-otp, item, kbd, label, menubar, native-select, navigation-menu, pagination, popover, progress,
radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner, spinner,
switch, table, tabs, textarea, toggle, toggle-group, tooltip, typography.

**Ore (headless, ~38):** the behavior primitives behind the above (accordion, autocomplete, avatar, button,
calendar, checkbox, collapsible, combobox, command, dialog, drawer, field, hover-card, input, label,
navigation-menu, popover, progress, radio-group, resizable, select, separator, sheet, slider, sonner,
switch, tabs, toggle, toggle-group, tooltip, …) plus shared `core` helpers and `forms` utilities.

Browse `libs/frg/<name>/README.md` and `libs/ore/<name>/README.md` for per-component notes.
