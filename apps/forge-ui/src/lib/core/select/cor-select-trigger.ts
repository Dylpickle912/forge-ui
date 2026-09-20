import { computed, Directive, effect, ElementRef, inject, input } from '@angular/core';
import { CorPopoverTrigger } from '../popover/cor-popover-trigger';
import { CorSelect } from './cor-select';

/**
 * The button that opens a {@link CorSelect} and shows its current value.
 *
 * `role="combobox"` with `aria-haspopup="listbox"`: it is a control holding a value, not a
 * button that performs an action, and that is the pairing assistive tech expects for one.
 */
@Directive({
	selector: 'button[corSelectTrigger],button[corSelectTriggerFor]',
	exportAs: 'corSelectTrigger',
	host: {
		role: 'combobox',
		'aria-haspopup': 'listbox',
		'[attr.aria-disabled]': 'isDisabled() || null',
		'[attr.disabled]': 'isDisabled() || null',
		'(keydown.arrowdown)': 'openMenu($event)',
		'(keydown.arrowup)': 'openMenu($event)',
	},
})
export class CorSelectTrigger extends CorPopoverTrigger {
	private readonly _element = inject(ElementRef, { host: true });

	public readonly corSelectTriggerFor = input<CorSelect | undefined>(undefined, {
		alias: 'corSelectTriggerFor',
	});

	/** Disabled by input on the trigger, or by the form through the select's CVA. */
	public readonly isDisabled = computed(
		() => this.disabled() || (this.corSelectTriggerFor()?.formDisabled() ?? false),
	);
	public readonly disabled = input(false);

	/** What the trigger shows: the chosen option's text, or nothing when unset. */
	public readonly label = computed(() => this.corSelectTriggerFor()?.selectedLabel() ?? null);

	private _wasOpen = false;

	constructor() {
		super();

		// An effect, not a constructor read: inputs are not bound yet at construction.
		effect(() => {
			const select = this.corSelectTriggerFor();
			if (select) this.mutableCorDialogTriggerFor.set(select);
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
		this.corSelectTriggerFor()?.open();
	}
}
