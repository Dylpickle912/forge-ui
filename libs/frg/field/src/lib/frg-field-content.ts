import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgFieldContent],frg-field-content',
	host: { 'data-slot': 'field-content' },
})
export class FrgFieldContent {
	constructor() {
		classes(() => 'forge-field-content group/field-content flex flex-1 flex-col leading-snug');
	}
}
