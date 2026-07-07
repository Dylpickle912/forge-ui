import { Directive } from '@angular/core';
import { FrgLabel } from '@forge-ui/frg/label';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgFieldLabel],frg-field-label',
	hostDirectives: [FrgLabel],
	host: { 'data-slot': 'field-label' },
})
export class FrgFieldLabel {
	constructor() {
		classes(() => [
			'forge-field-label group/field-label peer/field-label flex w-fit',
			'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col',
		]);
	}
}
