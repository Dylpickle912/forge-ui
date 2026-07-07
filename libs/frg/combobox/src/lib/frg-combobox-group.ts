import { Directive } from '@angular/core';
import { OreComboboxGroup } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxGroup]',
	hostDirectives: [OreComboboxGroup],
	host: { 'data-slot': 'combobox-group' },
})
export class FrgComboboxGroup {
	constructor() {
		classes(() => 'data-hidden:hidden');
	}
}
