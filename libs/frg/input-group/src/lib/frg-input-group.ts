import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgInputGroup],frg-input-group',
	host: {
		'data-slot': 'input-group',
		role: 'group',
	},
})
export class FrgInputGroup {
	constructor() {
		classes(
			() =>
				'group/input-group forge-input-group relative flex w-full min-w-0 items-center outline-none has-[>textarea]:h-auto',
		);
	}
}
