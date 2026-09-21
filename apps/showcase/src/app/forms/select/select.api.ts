import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Select: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const SELECT_DOC: ComponentDoc = {
	id: 'select',
	title: 'Select',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0knk1',
	layers: { helm: true, brain: true },
	lead: 'A listbox on an overlay, with typeahead and keyboard selection. It shares the Popover machinery with Menu but is a different control: it holds a value, so it opens onto the current option rather than the first.',
	importLine: "import { HlmSelectContent, HlmSelectOption, HlmSelectTrigger } from '@forge-ui';",
	brainLine: "import { BrnSelect, BrnSelectTrigger } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmSelectContent, HlmSelectOption, HlmSelectTrigger } from '@forge-ui';
import { BrnSelect, BrnSelectContent, BrnSelectOption, BrnSelectTrigger } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmSelectTrigger, HlmSelectContent, HlmSelectOption,
    BrnSelect, BrnSelectTrigger, BrnSelectContent, BrnSelectOption,
  ],
  template: \`
    <brn-select #region [(value)]="value" side="bottom" align="start">
      <div hlmSelectContent *brnSelectContent>
        <button hlmSelectOption="eu-west">Europe (Ireland)</button>
        <button hlmSelectOption="us-east">US East (Virginia)</button>
        <button hlmSelectOption="ap-south" disabled>Asia Pacific (Mumbai)</button>
      </div>
    </brn-select>

    <!-- the options only exist while the overlay is open, so the trigger's label comes
         from the same data they are built from -->
    <button hlmSelectTrigger [brnSelectTriggerFor]="region">
      {{ label() ?? 'Choose a region' }}
    </button>
  \`,
})
export class Demo {
  protected readonly value = signal('eu-west');
  protected readonly label = computed(() => REGIONS.find((o) => o.value === this.value())?.label ?? null);
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <brn-select formControlName="region">`,
	props: [
		{
			name: 'value',
			type: 'unknown',
			def: 'null',
			desc: 'The chosen value, two-way with [(value)]. Compared with Object.is.',
		},
		{
			name: 'selectedLabel()',
			type: 'Signal<string | null>',
			def: 'null',
			desc: "The chosen option's text, once that option has rendered. The options live in the overlay template, so this is null until the select has been opened at least once — when your options come from data, render the trigger's label from that data instead.",
		},
		{
			name: 'brnSelectTriggerFor',
			type: 'BrnSelect',
			def: '—',
			desc: 'The select this button opens. ArrowDown and ArrowUp open it too.',
		},
		{
			name: 'hlmSelectOption',
			type: 'unknown',
			def: 'null',
			desc: "The option's value. Its text becomes the trigger's label when chosen.",
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: 'On the trigger, matching the Input sizes so the two line up in a form.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Error border and focus colour on the trigger. Picked up inside a failing hlm-form-field.',
		},
		{ name: 'side / align', type: "'top'|'right'|'bottom'|'left' / 'start'|'center'|'end'", def: "'bottom' / 'center'", desc: 'Inherited from Popover.' },
	],
	dos: [
		'Show the chosen option on the trigger, with a placeholder when nothing is chosen yet.',
		'Reach for a select past about five options; below that, a radio group shows them all at once.',
		'Order options the way the user thinks of them, not alphabetically by accident.',
	],
	donts: [
		"Don't use a select for an action — that is a Menu.",
		"Don't put more than a screenful of options in one without a search; use Command.",
		"Don't leave the trigger blank when a value is set.",
	],
	a11y: [
		'The trigger is role="combobox" with aria-haspopup="listbox"; the panel is role="listbox" with role="option" buttons carrying aria-selected.',
		'Opening focuses the chosen option rather than the first, so the control resumes where it was left.',
		'Arrows move, Home and End reach the ends, and typeahead jumps by the first letters — disabled options are skipped throughout.',
		'Escape and an outside click close it, and the trigger takes focus back either way, so a keyboard user is never dropped on the page body.',
	],
};
