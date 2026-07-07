import { Directive } from '@angular/core';
import { OreCommandSeparator } from '@forge-ui/ore/command';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCommandSeparator],frg-command-separator',
	hostDirectives: [OreCommandSeparator],
	host: {
		'data-slot': 'command-separator',
	},
})
export class FrgCommandSeparator {
	constructor() {
		classes(() => 'forge-command-separator block data-hidden:hidden');
	}
}
