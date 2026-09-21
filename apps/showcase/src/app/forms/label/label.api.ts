import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Label: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const LABEL_DOC: ComponentDoc = {
	id: 'label',
	title: 'Label',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kn5k',
	layers: { helm: true, brain: true },
	lead: 'A label bound to its control through the native for attribute, so clicking it focuses or toggles the control. Pass disabled alongside the control to grey both out together.',
	importLine: "import { HlmLabel } from '@forge-ui';",
	brainLine: "import { BrnLabel } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmLabel],
  template: \`
    <label hlmLabel for="email">Email</label>
    <input id="email" type="email" />

    <!-- mark the requirement with data-required to pick up the error colour -->
    <label hlmLabel for="name">
      Name <span data-required aria-hidden="true">*</span>
    </label>
    <input id="name" required />

    <label hlmLabel for="locked" disabled>Locked</label>
    <input id="locked" disabled />
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'color',
			type: "'default' | 'subtle' | 'error'",
			def: "'default'",
			desc: 'Use error to pair the label with a failed control.',
		},
		{ name: 'size', type: "'default' | 'sm' | 'lg'", def: "'default'", desc: '14px default, 12px sm, 16px lg.' },
		{
			name: 'disabled',
			type: 'boolean',
			def: 'false',
			desc: 'Forwarded to BrnLabel: sets data-disabled, drops to the disabled text colour and shows not-allowed on hover.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
		{
			name: '[data-required]',
			type: 'attribute',
			def: '—',
			desc: 'Any child carrying it renders in the error colour — the usual way to mark the asterisk.',
		},
	],
	dos: [
		'Point for at the control id so clicking the label focuses it.',
		'Keep the label visible — placeholders disappear as soon as the user types.',
		'Mirror the control disabled state onto the label so the pair reads as one unit.',
	],
	donts: [
		"Don't use a label as a heading for a group — use a fieldset legend.",
		"Don't put interactive content inside a label; the click is already claimed by the control.",
		"Don't rely on the asterisk alone — also set required on the control.",
	],
	a11y: [
		'The native for/id pairing gives the control its accessible name, with no ARIA needed.',
		'The text is not selectable, so double-clicking a label toggles its checkbox instead of selecting words.',
		'data-required is decorative — mark the asterisk aria-hidden and set required on the control itself.',
	],
};
