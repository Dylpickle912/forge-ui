import { Directive } from '@angular/core';
import { OreDialogTitle } from '@forge-ui/ore/dialog';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDialogTitle]',
	hostDirectives: [OreDialogTitle],
	host: { 'data-slot': 'dialog-title' },
})
export class FrgDialogTitle {
	constructor() {
		classes(() => 'forge-dialog-title');
	}
}
