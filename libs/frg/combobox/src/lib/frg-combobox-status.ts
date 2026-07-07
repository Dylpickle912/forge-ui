import { Directive } from '@angular/core';
import { OreComboboxStatus } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxStatus],frg-combobox-status',
	hostDirectives: [OreComboboxStatus],
	host: { 'data-slot': 'combobox-status' },
})
export class FrgComboboxStatus {
	constructor() {
		classes(() => 'forge-combobox-status flex w-full items-center justify-center text-center');
	}
}
