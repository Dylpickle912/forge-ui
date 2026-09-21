import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Button: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const BUTTON_DOC: ComponentDoc = {
	id: 'button',
	title: 'Button',
	status: 'stable',
	category: 'Actions',
	ticket: '86bc0kmkx',
	layers: { helm: true, brain: true },
	lead: 'A directive, not a component — apply hlmButton to any <button> or <a> and pick appearance, color and size. Behaviour (disabled semantics, click suppression) comes from BrnButton.',
	importLine: "import { HlmButton } from '@forge-ui';",
	brainLine: "import { BrnButton } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmButton } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton],
  template: \`
    <button hlmButton appearance="flat" color="primary">Primary</button>
    <button hlmButton appearance="outline" color="error" size="sm">Delete</button>
    <button hlmButton appearance="ghost" color="success">Save</button>
    <a hlmButton appearance="link" href="#">Read the docs</a>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'appearance',
			type: "'flat' | 'outline' | 'ghost' | 'link'",
			def: "'flat'",
			desc: 'Visual weight. Compound variants pair it with color.',
		},
		{
			name: 'color',
			type: "'default' | 'primary' | 'success' | 'error' | 'warning' | 'info'",
			def: "'default'",
			desc: 'Semantic intent; also drives the focus ring colour.',
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'",
			def: "'default'",
			desc: '32px default, 24px sm, 40px lg. Icon sizes are square.',
		},
		{
			name: 'disabled',
			type: 'boolean',
			def: 'false',
			desc: 'Forwarded to BrnButton: sets data-disabled, drops opacity and suppresses clicks.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Use one flat primary button per view as the clear next step.',
		'Pair destructive actions with outline or ghost until the confirm step.',
		'Give icon-only buttons an aria-label.',
	],
	donts: [
		"Don't override height with utility classes — use size.",
		"Don't use link appearance inside a button group.",
		"Don't stack two flat primary buttons side by side.",
	],
	a11y: [
		'Disabled buttons keep tabindex handling from BrnButton so screen readers still announce them.',
		'focus-visible renders a 2px outline offset by 2px in the button colour.',
		'aria-invalid renders the error border automatically.',
	],
};
