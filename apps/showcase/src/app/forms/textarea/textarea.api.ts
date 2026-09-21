import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Textarea: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const TEXTAREA_DOC: ComponentDoc = {
	id: 'textarea',
	title: 'Textarea',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kp2r',
	layers: { helm: true, brain: false },
	lead: 'Multi-line text entry on a native <textarea>. Resizes vertically by default, or set autoResize to grow with its content up to maxRows.',
	importLine: "import { HlmTextarea } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmLabel, HlmTextarea } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmTextarea, HlmLabel],
  template: \`
    <label hlmLabel for="notes">Release notes</label>
    <textarea hlmTextarea id="notes" rows="4" placeholder="What changed?"></textarea>

    <!-- grows with the content, then scrolls past six rows -->
    <textarea hlmTextarea autoResize [maxRows]="6" placeholder="Grows as you type"></textarea>

    <textarea hlmTextarea resize="none" rows="3">Fixed height</textarea>
    <textarea hlmTextarea [error]="true" rows="3">Too short</textarea>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: 'Padding and type scale, matching the Input sizes.',
		},
		{
			name: 'resize',
			type: "'vertical' | 'none'",
			def: "'vertical'",
			desc: 'Whether the user can drag the control taller. Ignored while autoResize is on.',
		},
		{
			name: 'autoResize',
			type: 'boolean',
			def: 'false',
			desc: 'Grow to fit the content instead of scrolling. Forces resize to none.',
		},
		{
			name: 'maxRows',
			type: 'number',
			def: '0',
			desc: 'Ceiling for autoResize in rows; past it the control scrolls again. 0 means no ceiling.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Error border and focus colour, and sets aria-invalid.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Set rows to the height you expect the common answer to need.',
		'Pair autoResize with maxRows so one long answer cannot push the submit button off screen.',
		'Use a textarea whenever the answer may contain a line break.',
	],
	donts: [
		"Don't use a textarea for a single-line value — use Input.",
		"Don't disable resizing without autoResize; that leaves the user stuck with your guess.",
		"Don't rely on the border alone to report an error — pair it with a message.",
	],
	a11y: [
		'error sets aria-invalid so the control is announced as invalid, not merely outlined.',
		'autoResize changes only the height, so the caret and text selection are untouched.',
		'The focus outline is 2px offset by 2px, in the primary colour or the error colour when invalid.',
	],
};
