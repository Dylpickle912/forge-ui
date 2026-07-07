import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'fieldset[frgFieldSet]',
	host: { 'data-slot': 'field-set' },
})
export class FrgFieldSet {
	constructor() {
		classes(() => 'forge-field-set flex flex-col');
	}
}
