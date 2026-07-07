import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgFieldTitle],frg-field-title',
	host: { 'data-slot': 'field-label' },
})
export class FrgFieldTitle {
	constructor() {
		classes(() => 'forge-field-title flex w-fit items-center');
	}
}
