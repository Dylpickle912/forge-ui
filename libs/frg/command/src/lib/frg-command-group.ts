import { Directive } from '@angular/core';
import { OreCommandGroup } from '@forge-ui/ore/command';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCommandGroup],frg-command-group',
	hostDirectives: [
		{
			directive: OreCommandGroup,
			inputs: ['id'],
		},
	],
	host: {
		'data-slot': 'command-group',
	},
})
export class FrgCommandGroup {
	constructor() {
		classes(() => 'forge-command-group block data-hidden:hidden');
	}
}
