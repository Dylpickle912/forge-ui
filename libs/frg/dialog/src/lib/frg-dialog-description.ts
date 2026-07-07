import { Directive } from '@angular/core';
import { OreDialogDescription } from '@forge-ui/ore/dialog';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDialogDescription]',
	hostDirectives: [OreDialogDescription],
	host: { 'data-slot': 'dialog-description' },
})
export class FrgDialogDescription {
	constructor() {
		classes(() => 'forge-dialog-description');
	}
}
