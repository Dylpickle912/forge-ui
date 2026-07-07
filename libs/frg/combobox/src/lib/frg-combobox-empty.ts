import { Directive } from '@angular/core';
import { OreComboboxEmpty } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxEmpty],frg-combobox-empty',
	hostDirectives: [OreComboboxEmpty],
	host: { 'data-slot': 'combobox-empty' },
})
export class FrgComboboxEmpty {
	constructor() {
		classes(() => 'forge-combobox-empty');
	}
}
