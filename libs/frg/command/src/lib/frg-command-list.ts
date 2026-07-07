import { Directive } from '@angular/core';
import { OreCommandList } from '@forge-ui/ore/command';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCommandList],frg-command-list',
	hostDirectives: [
		{
			directive: OreCommandList,
			inputs: ['id'],
		},
	],
	host: {
		'data-slot': 'command-list',
	},
})
export class FrgCommandList {
	constructor() {
		classes(() => 'forge-command-list overflow-x-hidden overflow-y-auto');
	}
}
