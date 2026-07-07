import { Directive } from '@angular/core';
import { OreCollapsibleContent } from '@forge-ui/ore/collapsible';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCollapsibleContent],frg-collapsible-content',
	hostDirectives: [{ directive: OreCollapsibleContent, inputs: ['id'] }],
	host: { 'data-slot': 'collapsible-content' },
})
export class FrgCollapsibleContent {
	constructor() {
		classes(() => 'data-[state=closed]:hidden');
	}
}
