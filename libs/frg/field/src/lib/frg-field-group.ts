import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgFieldGroup],frg-field-group',
	host: { 'data-slot': 'field-group' },
})
export class FrgFieldGroup {
	constructor() {
		classes(() => 'forge-field-group group/field-group @container/field-group flex w-full flex-col');
	}
}
