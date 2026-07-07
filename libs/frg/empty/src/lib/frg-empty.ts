import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgEmpty],frg-empty',
	host: { 'data-slot': 'empty' },
})
export class FrgEmpty {
	constructor() {
		classes(
			() => 'forge-empty flex w-full min-w-0 flex-1 flex-col items-center justify-center text-center text-balance',
		);
	}
}
