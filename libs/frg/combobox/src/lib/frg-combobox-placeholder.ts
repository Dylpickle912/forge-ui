import { Directive } from '@angular/core';
import { OreComboboxPlaceholder } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxPlaceholder],frg-combobox-placeholder',
	hostDirectives: [OreComboboxPlaceholder],
	host: { 'data-slot': 'combobox-placeholder' },
})
export class FrgComboboxPlaceholder {
	constructor() {
		classes(
			() =>
				'forge-combobox-placeholder flex items-center data-hidden:hidden [&_ng-icon]:pointer-events-none [&_ng-icon]:shrink-0',
		);
	}
}
