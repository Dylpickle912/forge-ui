import { Directive } from '@angular/core';
import { OreSelectPlaceholder } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSelectPlaceholder],frg-select-placeholder',
	hostDirectives: [OreSelectPlaceholder],
	host: { 'data-slot': 'select-placeholder' },
})
export class FrgSelectPlaceholder {
	constructor() {
		classes(
			() =>
				'forge-select-placeholder flex items-center data-hidden:hidden [&_ng-icon]:pointer-events-none [&_ng-icon]:shrink-0',
		);
	}
}
