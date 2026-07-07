import { computed, Directive, input } from '@angular/core';
import { stringifyAsLabel } from '@forge-ui/ore/core';
import { injectOreComboboxBase } from './ore-combobox.token';

@Directive({
	selector: '[oreComboboxValue]',
	host: {
		'[attr.data-placeholder]': '_isPlaceholder() ? "" : null',
		'[attr.data-hidden]': 'hidden() ? "" : null',
		'[textContent]': '_value()',
	},
})
export class OreComboboxValue<T> {
	private readonly _combobox = injectOreComboboxBase<T>();

	public readonly placeholder = input<string>('');

	protected readonly _isPlaceholder = computed(() => !this._combobox.hasValue());

	public readonly hidden = computed(() => !this._combobox.hasValue() && !this.placeholder());

	protected readonly _value = computed(() => {
		return this._combobox.hasValue()
			? stringifyAsLabel(this._combobox.value(), this._combobox.itemToString())
			: this.placeholder();
	});
}
