import { Directive } from '@angular/core';
import { OreAccordion } from '@forge-ui/ore/accordion';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAccordion], frg-accordion',
	hostDirectives: [{ directive: OreAccordion, inputs: ['type', 'orientation'] }],
	host: {
		'data-slot': 'accordion',
	},
})
export class FrgAccordion {
	constructor() {
		classes(() => 'forge-accordion flex w-full flex-col');
	}
}
