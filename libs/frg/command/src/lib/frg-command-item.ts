import { Directive } from '@angular/core';
import { OreCommandItem } from '@forge-ui/ore/command';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'button[frgCommandItem],button[frg-command-item]',
	hostDirectives: [
		{
			directive: OreCommandItem,
			inputs: ['value', 'disabled', 'id'],
			outputs: ['selected'],
		},
	],
	host: {
		'data-slot': 'command-item',
	},
})
export class FrgCommandItem {
	constructor() {
		classes(
			() =>
				'forge-command-item group/command-item w-full data-disabled:pointer-events-none data-disabled:opacity-50 data-hidden:hidden [&>ng-icon]:pointer-events-none [&>ng-icon]:shrink-0',
		);
	}
}
