import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgEmptyContent],frg-empty-content',
	host: { 'data-slot': 'empty-content' },
})
export class FrgEmptyContent {
	constructor() {
		classes(() => 'forge-empty-content flex w-full max-w-sm min-w-0 flex-col items-center text-balance');
	}
}
