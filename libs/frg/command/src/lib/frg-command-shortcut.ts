import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCommandShortcut],frg-command-shortcut',
	host: {
		'data-slot': 'command-shortcut',
	},
})
export class FrgCommandShortcut {
	constructor() {
		classes(() => 'forge-command-shortcut');
	}
}
