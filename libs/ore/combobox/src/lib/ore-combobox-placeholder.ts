import { Directive } from '@angular/core';
import { injectOreComboboxBase } from './ore-combobox.token';

@Directive({
	selector: '[oreComboboxPlaceholder]',
	host: {
		'[attr.data-hidden]': '_hasValue() ? "" : null',
	},
})
export class OreComboboxPlaceholder {
	private readonly _combobox = injectOreComboboxBase();

	protected readonly _hasValue = this._combobox.hasValue;
}
