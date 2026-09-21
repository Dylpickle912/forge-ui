import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Progress: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const PROGRESS_DOC: ComponentDoc = {
	id: 'progress',
	title: 'Progress',
	status: 'new',
	category: 'Feedback',
	ticket: '86bc0knac',
	layers: { helm: true, brain: true },
	lead: 'A progress bar for when you know how far along the operation is — and for when you do not. A null value is indeterminate, which is a different thing from zero.',
	importLine: "import { HlmProgress } from '@forge-ui';",
	brainLine: "import { BrnProgress } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmProgress } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmProgress],
  template: \`
    <hlm-progress [value]="uploaded()" aria-label="Upload progress" />

    <!-- running, with no idea how far: null, not 0 -->
    <hlm-progress [value]="null" aria-label="Connecting" />

    <!-- a range that is not a percentage, with the spoken value to match -->
    <hlm-progress
      [value]="7" [max]="12"
      valueText="Step 7 of 12"
      aria-label="Setup progress"
    />
  \`,
})
export class Demo {
  protected readonly uploaded = signal(63);
}`,
	props: [
		{
			name: 'value',
			type: 'number | null',
			def: 'null',
			desc: 'How far along. Null is indeterminate — running, with no idea how far. Values outside the range are clamped.',
		},
		{ name: 'min / max', type: 'number', def: '0 / 100', desc: 'The range the value sits in.' },
		{
			name: 'valueText',
			type: 'string',
			def: 'undefined',
			desc: 'Overrides the spoken value, for when a percentage is not the useful unit — "Step 7 of 12".',
		},
		{ name: 'size', type: "'default' | 'sm' | 'lg'", def: "'default'", desc: '8px, 4px and 12px tall.' },
		{
			name: 'color',
			type: "'primary' | 'success' | 'warning' | 'error'",
			def: "'primary'",
			desc: 'The fill colour. Use error for a stalled or failing operation.',
		},
	],
	dos: [
		'Give it a name with aria-label — "63%" alone does not say what is 63% done.',
		'Use null while you genuinely do not know the size of the job.',
		'Set valueText when the unit is steps or files rather than a percentage.',
	],
	donts: [
		'Don’t use 0 to mean indeterminate; a bar that sits empty looks stuck rather than busy.',
		'Don’t use a progress bar for something under about a second — it reads as a flash.',
		'Don’t use one for an indeterminate wait where a Spinner would do; a bar promises an end.',
	],
	a11y: [
		'role="progressbar" with aria-valuemin and aria-valuemax always present.',
		'Indeterminate omits aria-valuenow entirely, which is what says the amount is unknown rather than reporting a misleading number.',
		'aria-valuetext carries a percentage by default, or whatever you set — so the announcement matches the unit the user is thinking in.',
		'The bar needs a name of its own; the component cannot invent one.',
	],
};
