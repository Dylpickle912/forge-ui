import { Directive } from '@angular/core';
import { OreAccordionItem } from '@forge-ui/ore/accordion';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAccordionItem],frg-accordion-item',
	hostDirectives: [
		{
			directive: OreAccordionItem,
			inputs: ['isOpened', 'disabled'],
			outputs: ['openedChange'],
		},
	],
	host: {
		'data-slot': 'accordion-item',
	},
})
export class FrgAccordionItem {
	constructor() {
		classes(() => 'forge-accordion-item flex flex-col');
	}
}
