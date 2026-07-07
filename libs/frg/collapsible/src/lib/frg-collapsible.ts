import { Directive } from '@angular/core';
import { OreCollapsible } from '@forge-ui/ore/collapsible';

@Directive({
	selector: '[frgCollapsible],frg-collapsible',
	hostDirectives: [
		{
			directive: OreCollapsible,
			inputs: ['expanded', 'disabled'],
			outputs: ['expandedChange'],
		},
	],
	host: { 'data-slot': 'collapsible' },
})
export class FrgCollapsible {}
