import { Directive } from '@angular/core';
import { OreSelectSeparator } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSelectSeparator],frg-select-separator',
	hostDirectives: [{ directive: OreSelectSeparator, inputs: ['orientation'] }],
	host: { 'data-slot': 'select-separator' },
})
export class FrgSelectSeparator {
	constructor() {
		classes(() => 'forge-select-separator pointer-events-none');
	}
}
