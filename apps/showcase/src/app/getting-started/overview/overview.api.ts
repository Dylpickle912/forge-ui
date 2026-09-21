import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for the showcase overview: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const OVERVIEW_DOC: ComponentDoc = {
	id: 'overview',
	title: 'Forge UI',
	status: 'stable',
	category: 'Getting started',
	lead: 'An Angular component library in two layers: headless behaviour primitives and Tailwind-styled shells built on top of them. Fork of spartan, trimmed to just the components.',
	importLine: "import { HlmButton } from '@forge-ui';",
	brainLine: "import { BrnButton } from '@forge-ui';",
	code: `// standalone component, tree-shakeable imports
import { Component } from '@angular/core';
import { HlmButton, HlmIcon } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton, HlmIcon],
  template: \`
    <button hlmButton color="primary">Forge it</button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'hlm()',
			type: '(...classes: ClassValue[]) => string',
			def: '—',
			desc: 'clsx + tailwind-merge helper every shell directive uses to merge your class with its variants.',
		},
		{
			name: 'ForgeThemeService',
			type: 'Injectable',
			def: '—',
			desc: 'Light / dark / system mode, persisted to localStorage under app-forge-theme-mode and applied as .dark on <html>.',
		},
		{
			name: 'IconRegistryService',
			type: 'Injectable',
			def: '—',
			desc: 'Registers icon sets (the shipped Lucide and Phosphor fonts, or SVG literals) consumed by <hlm-icon>.',
		},
	],
	dos: [
		'Import from the deep entry point you need so unused components tree-shake out.',
		'Theme through the --theme-pulsar-* CSS variables rather than overriding component classes.',
		'Reach for the cor* core layer when you have your own design system.',
	],
	donts: [
		"Don't hand-edit generated Tailwind classes on shell directives — pass class and let hlm() merge.",
		"Don't mix the brain and helm layers for the same component instance.",
		"Don't ship the whole barrel import in a lazy route.",
	],
	a11y: [
		'Every core primitive owns its ARIA wiring, focus trap and keyboard contract — the shell layer only adds classes.',
		'Colour tokens meet 4.5:1 against their paired surface in both light and dark themes.',
		'All interactive elements keep a 2px offset focus ring driven by focus-visible.',
	],
};
