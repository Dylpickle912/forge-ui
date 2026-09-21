import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Toggle: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const TOGGLE_DOC: ComponentDoc = {
	id: 'toggle',
	title: 'Toggle',
	status: 'new',
	category: 'Actions',
	ticket: '86bc0kpbj',
	layers: { helm: true, brain: true },
	lead: 'A button that stays pressed. It reports aria-pressed rather than aria-checked, because it is a button whose effect is currently applied — bold in an editor — not a value being chosen.',
	importLine: "import { HlmToggle } from '@forge-ui';",
	brainLine: "import { BrnToggle } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmToggle } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmToggle],
  template: \`
    <button hlmToggle [(pressed)]="bold" aria-label="Bold"><b>B</b></button>

    <button hlmToggle appearance="outline" [(pressed)]="wrap">Wrap lines</button>

    <button hlmToggle size="sm" [pressed]="true" disabled>Locked on</button>
  \`,
})
export class Demo {
  protected readonly bold = signal(false);
  protected readonly wrap = signal(true);
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <button hlmToggle formControlName="bold">B</button>`,
	props: [
		{ name: 'pressed', type: 'boolean', def: 'false', desc: 'Two-way with [(pressed)].' },
		{
			name: 'appearance',
			type: "'ghost' | 'outline'",
			def: "'ghost'",
			desc: 'ghost sits flat until hovered or pressed; outline keeps a visible border at rest.',
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: '32px default, 24px sm, 40px lg, with a matching min-width so an icon-only toggle stays square.',
		},
		{ name: 'disabled', type: 'boolean', def: 'false', desc: 'The native attribute, via the headless layer.' },
		{ name: '(changed)', type: 'output<boolean>', def: '—', desc: 'Emits the new state on every press.' },
	],
	dos: [
		'Use a toggle where the effect is visible immediately and reversible.',
		'Give an icon-only toggle an aria-label naming what it does, not its state.',
		'Keep the label the same in both states — aria-pressed reports which one you are in.',
	],
	donts: [
		"Don't relabel between states (Play / Pause) — that is a button, not a toggle.",
		"Don't use a toggle where the choice needs saving; use a checkbox.",
		"Don't build a one-of-many picker from separate toggles — use a toggle group.",
	],
	a11y: [
		'Applied to a real <button>, so focus, Space, Enter and disabled all come from the element — nothing has to be re-implemented.',
		'aria-pressed reports the state, so the accessible name can stay constant.',
		'The pressed fill is the primary transparent token, which keeps a 4.5:1 text contrast in both themes.',
	],
};
