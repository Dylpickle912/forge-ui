import { Directive } from '@angular/core';
import { OreCommand } from '@forge-ui/ore/command';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCommand],frg-command',
	hostDirectives: [
		{
			directive: OreCommand,
			inputs: ['id', 'filter', 'search', 'disabled'],
			outputs: ['valueChange', 'searchChange'],
		},
	],
	host: {
		'data-slot': 'command',
	},
})
export class FrgCommand {
	constructor() {
		classes(() => 'forge-command flex size-full flex-col overflow-hidden');
	}
}
