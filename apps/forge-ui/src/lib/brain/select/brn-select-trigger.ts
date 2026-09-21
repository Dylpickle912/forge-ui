import { computed, Directive, effect, ElementRef, inject, input } from '@angular/core';
import { BrnPopoverTrigger } from '../popover/brn-popover-trigger';
import { BrnSelect } from './brn-select';

/**
 * The button that opens a {@link BrnSelect} and shows its current value.
 *
 * `role="combobox"` with `aria-haspopup="listbox"`: it is a control holding a value, not a
 * button that performs an action, and that is the pairing assistive tech expects for one.
 */
@Directive({
	selector: 'button[brnSelectTrigger],button[brnSelectTriggerFor]',
	exportAs: 'brnSelectTrigger',
	host: {
		role: 'combobox',
		'aria-haspopup': 'listbox',
		'[attr.aria-disabled]': 'isDisabled() || null',
		'[attr.disabled]': 'isDisabled() || null',
		'(keydown.arrowdown)': 'openMenu($event)',
		'(keydown.arrowup)': 'openMenu($event)',
	},
})
export class BrnSelectTrigger extends BrnPopoverTrigger {
	private readonly _element = inject(ElementRef, { host: true });

	public readonly brnSelectTriggerFor = input<BrnSelect | undefined>(undefined, {
		alias: 'brnSelectTriggerFor',
	});

	/** Disabled by input on the trigger, or by the form through the select's CVA. */
	public readonly isDisabled = computed(
		() => this.disabled() || (this.brnSelectTriggerFor()?.formDisabled() ?? false),
	);
	public readonly disabled = input(false);

	/** What the trigger shows: the chosen option's text, or nothing when unset. */
	public readonly label = computed(() => this.brnSelectTriggerFor()?.selectedLabel() ?? null);

	private _wasOpen = false;

	constructor() {
		super();

		// An effect, not a constructor read: inputs are not bound yet at construction.
		effect(() => {
			const select = this.brnSelectTriggerFor();
			if (select) this.mutableBrnDialogTriggerFor.set(select);
		});

		// Take focus back when the listbox closes, so a keyboard user is not dropped on <body>.
		effect(() => {
			const state = this.state();
			const wasOpen = this._wasOpen;
			this._wasOpen = state === 'open';

			if (wasOpen && state !== 'open') {
				this._element.nativeElement.focus({ preventScroll: true });
			}
		});
	}

	protected openMenu(event: Event): void {
		if (this.isDisabled()) return;

		event.preventDefault();
		this.brnSelectTriggerFor()?.open();
	}
}
