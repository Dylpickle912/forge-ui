import { Directive } from '@angular/core';
import { OreComboboxLabel } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxLabel]',
	hostDirectives: [{ directive: OreComboboxLabel, inputs: ['id'] }],
	host: { 'data-slot': 'combobox-label' },
})
export class FrgComboboxLabel {
	constructor() {
		classes(() => 'forge-combobox-label');
	}
}
