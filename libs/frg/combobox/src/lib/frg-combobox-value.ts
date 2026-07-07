import { Directive } from '@angular/core';
import { OreComboboxValue } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxValue],frg-combobox-value',
	hostDirectives: [{ directive: OreComboboxValue, inputs: ['placeholder'] }],
	host: { 'data-slot': 'combobox-value' },
})
export class FrgComboboxValue {
	constructor() {
		classes(() => 'data-hidden:hidden');
	}
}
