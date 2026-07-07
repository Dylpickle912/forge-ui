import { Directive } from '@angular/core';
import { OreComboboxList } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxList]',
	hostDirectives: [{ directive: OreComboboxList, inputs: ['id'] }],
	host: { 'data-slot': 'combobox-list' },
})
export class FrgComboboxList {
	constructor() {
		classes(() => 'forge-combobox-list overflow-y-auto overscroll-contain');
	}
}
