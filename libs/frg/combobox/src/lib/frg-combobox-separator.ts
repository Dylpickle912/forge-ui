import { Directive } from '@angular/core';
import { OreComboboxSeparator } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxSeparator]',
	hostDirectives: [{ directive: OreComboboxSeparator, inputs: ['orientation'] }],
	host: { 'data-slot': 'combobox-separator' },
})
export class FrgComboboxSeparator {
	constructor() {
		classes(() => 'forge-combobox-separator');
	}
}
