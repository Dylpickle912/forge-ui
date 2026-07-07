import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgEmptyHeader],frg-empty-header',
	host: { 'data-slot': 'empty-header' },
})
export class FrgEmptyHeader {
	constructor() {
		classes(() => 'forge-empty-header flex max-w-sm flex-col items-center');
	}
}
