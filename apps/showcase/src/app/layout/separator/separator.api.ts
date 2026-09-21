import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Separator: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const SEPARATOR_DOC: ComponentDoc = {
	id: 'separator',
	title: 'Separator',
	status: 'new',
	category: 'Layout',
	ticket: '86bc0knkt',
	layers: { helm: true, brain: true },
	lead: 'A horizontal or vertical rule. The whole component is one decision: whether the line is meaning or drawing. Decorative is the default, because most rules in an interface are drawing.',
	importLine: "import { HlmSeparator } from '@forge-ui';",
	brainLine: "import { BrnSeparator } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmSeparator } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmSeparator],
  template: \`
    <!-- drawing: a line for balance, not announced -->
    <div hlmSeparator></div>

    <!-- meaning: these really are two groups -->
    <div hlmSeparator [decorative]="false"></div>

    <!-- vertical rules stretch to their flex parent -->
    <div class="flex h-5 items-center gap-3">
      <span>Docs</span>
      <div hlmSeparator orientation="vertical"></div>
      <span>Source</span>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			def: "'horizontal'",
			desc: 'A vertical rule has no height of its own — it stretches to its flex parent, or takes the height you give it.',
		},
		{
			name: 'decorative',
			type: 'boolean',
			def: 'true',
			desc: 'True renders role="none" and the rule leaves the accessibility tree. Set false when the division is real, and it becomes role="separator".',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Leave it decorative when the line is there for balance — most of them are.',
		'Set decorative="false" when the rule genuinely divides one group of content from another.',
		'Put a vertical separator inside a flex row so it can stretch.',
	],
	donts: [
		"Don't announce every rule on the page; a screen reader reading \"separator\" ten times tells the user nothing.",
		"Don't use a separator to add spacing — that is margin.",
		"Don't give a vertical separator a fixed height when its parent already has one.",
	],
	a11y: [
		'Decorative rules are role="none" and disappear from the accessibility tree entirely.',
		'A real separator is role="separator", so the division is announced as the structure it is.',
		'aria-orientation is set only on a real separator, and only when vertical — horizontal is the implied default, so stating it adds nothing.',
	],
};
