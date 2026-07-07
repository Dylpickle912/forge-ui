import { Directive, input } from '@angular/core';
import { OreTabs } from '@forge-ui/ore/tabs';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgTabs],frg-tabs',
	hostDirectives: [
		{
			directive: OreTabs,
			inputs: ['orientation', 'activationMode', 'oreTabs: tab'],
			outputs: ['tabActivated'],
		},
	],
	host: {
		'data-slot': 'tabs',
	},
})
export class FrgTabs {
	public readonly tab = input.required<string>();

	constructor() {
		classes(() => 'group/tabs flex gap-2 data-[orientation=horizontal]:flex-col');
	}
}
