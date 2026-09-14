import { Directive, ElementRef, effect, inject } from '@angular/core';
import { injectOreColorPickerBase } from './ore-color-picker.token';

/**
 * A hex text input for the picker. Reflects the current colour and applies a typed hex on
 * `change` / Enter (invalid input is reverted).
 */
@Directive({
	selector: 'input[oreColorPickerInput]',
	exportAs: 'oreColorPickerInput',
	host: {
		type: 'text',
		autocomplete: 'off',
		autocorrect: 'off',
		autocapitalize: 'characters',
		spellcheck: 'false',
		'aria-label': 'Hex colour',
		'[attr.disabled]': '_disabled() ? "" : null',
		'(change)': 'commit($event)',
		'(keydown.enter)': 'commit($event)',
		'(blur)': 'reset()',
	},
})
export class OreColorPickerInput {
	private readonly _el = inject<ElementRef<HTMLInputElement>>(ElementRef);
	private readonly _picker = injectOreColorPickerBase();

	protected readonly _disabled = this._picker.disabledState;

	constructor() {
		// Keep the field in sync with the picker unless the user is actively editing it.
		effect(() => {
			const hex = this._picker.hex();
			if (this._el.nativeElement !== this._el.nativeElement.ownerDocument.activeElement) {
				this._el.nativeElement.value = hex;
			}
		});
	}

	protected commit(event: Event): void {
		const applied = this._picker.setHex(this._el.nativeElement.value);
		if (!applied) this.reset();
		event.stopPropagation();
	}

	protected reset(): void {
		this._el.nativeElement.value = this._picker.hex();
	}
}
