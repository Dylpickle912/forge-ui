# @forge-ui/ore

[![npm version](https://img.shields.io/npm/v/@forge-ui/ore.svg?style=flat-square)](https://www.npmjs.com/package/@forge-ui/ore)
[![npm downloads](https://img.shields.io/npm/dm/@forge-ui/ore.svg?style=flat-square)](https://www.npmjs.com/package/@forge-ui/ore)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Discord](https://dcbadge.limes.pink/api/server/EqHnxQ4uQr?style=flat-square)](https://discord.gg/EqHnxQ4uQr)

[Website](https://www.forge.ng) • [Documentation](https://www.forge.ng/documentation/installation) • [Components](https://www.forge.ng/components) • [GitHub](https://github.com/forge-ng/forge)

> Accessible, unstyled UI primitives for Angular. The behavior half of [forge/ui](https://www.forge.ng).

`@forge-ui/ore` is a fully tree-shakable collection of headless Angular primitives - keyboard navigation, focus management, ARIA wiring, and state - with zero opinions about styling. Pair it with [`helm`](https://www.forge.ng/documentation/installation) styles (copied into your codebase by the [forge CLI](https://www.npmjs.com/package/@forge-ui/cli)) for the full shadcn-style experience, or bring your own design system.

Inspired by [Radix UI](https://radix-ui.com) and [shadcn/ui](https://ui.shadcn.com), adapted for the Angular ecosystem.

## Installation

```bash
npm install @forge-ui/ore
# or
pnpm add @forge-ui/ore
# or
yarn add @forge-ui/ore
```

For the easiest setup, use the [forge CLI](https://www.npmjs.com/package/@forge-ui/cli) - it installs the right secondary entry points and copies matching helm styles in one command:

```bash
npm install -D @forge-ui/cli
ng g @forge-ui/cli:init
ng g @forge-ui/cli:ui
```

## Usage

Every primitive lives behind a secondary entry point so you only ship what you import:

```ts
import { Component } from '@angular/core';
import { OreAccordionImports } from '@forge-ui/ore/accordion';

@Component({
	selector: 'app-faq',
	imports: [OreAccordionImports],
	template: `
		<ore-accordion>
			<ore-accordion-item>
				<ore-accordion-trigger>Is it accessible?</ore-accordion-trigger>
				<ore-accordion-content>
					Yes. brain ships with keyboard navigation and full ARIA out of the box.
				</ore-accordion-content>
			</ore-accordion-item>
		</ore-accordion>
	`,
})
export class Faq {}
```

Each primitive exports an `Imports` array (e.g. `OreAccordionImports`, `OreDialogImports`) for one-line wiring, or you can cherry-pick individual directives and components.

## Secondary Entry Points

Import from a specific entry point to keep your bundle lean:

```ts
import { OreDialogImports } from '@forge-ui/ore/dialog';
import { OreSelectImports } from '@forge-ui/ore/select';
```

Available entry points:

`accordion`, `alert-dialog`, `autocomplete`, `avatar`, `button`, `calendar`, `checkbox`, `collapsible`, `combobox`, `command`, `core`, `date-time`, `date-time-luxon`, `dialog`, `field`, `forms`, `hover-card`, `input`, `input-otp`, `label`, `navigation-menu`, `popover`, `progress`, `radio-group`, `resizable`, `select`, `separator`, `sheet`, `slider`, `sonner`, `switch`, `tabs`, `textarea`, `toggle`, `toggle-group`, `tooltip`.

Browse the [components gallery](https://www.forge.ng/components) for live demos, API docs, and styled helm examples for each primitive.

## Tailwind Preset

`@forge-ui/ore` ships with the shared Tailwind preset that powers the helm styles. Most users have the [CLI](https://www.npmjs.com/package/@forge-ui/cli) wire this up for them, but you can also do it by hand by adding the preset to your CSS:

```css
@import '@forge-ui/ore/frg-tailwind-preset.css';
```

forge/ui requires Tailwind CSS v4.

## Peer Dependencies

`@forge-ui/ore` works with:

- Angular `>=21.0.0 <23.0.0` (core, common, forms, cdk)
- `rxjs` `>=6.6.0`
- `clsx` `>=2.0.0`
- `tailwindcss` `>=4.0.0`
- `tw-animate-css` `>=1.0.0` _(imported by the Tailwind preset)_
- `luxon` `>=3.0.0` _(optional - only required for `@forge-ui/ore/date-time-luxon`)_

## Documentation

- [Installation guide](https://www.forge.ng/documentation/installation)
- [CLI documentation](https://www.forge.ng/documentation/cli)
- [Theming](https://www.forge.ng/documentation/theming)
- [Components](https://www.forge.ng/components)

## Community

- [Discord](https://discord.gg/EqHnxQ4uQr)
- [GitHub](https://github.com/forge-ng/forge)
- [Twitter / X](https://twitter.com/goetzrobin)
- [Sponsor the project](https://github.com/sponsors/goetzrobin)

## License

MIT © [goetzrobin](https://github.com/goetzrobin) and the [forge contributors](https://github.com/forge-ng/forge/graphs/contributors)
