import { Directive, input } from '@angular/core';
import { OreTabsContent } from '@forge-ui/ore/tabs';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgTabsContent]',
	hostDirectives: [{ directive: OreTabsContent, inputs: ['oreTabsContent: frgTabsContent'] }],
	host: {
		'data-slot': 'tabs-content',
	},
})
export class FrgTabsContent {
	public readonly contentFor = input.required<string>({ alias: 'frgTabsContent' });

	constructor() {
		classes(() => 'flex-1 text-sm outline-none');
	}
}
