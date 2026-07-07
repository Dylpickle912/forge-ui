import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDialogHeader],frg-dialog-header',
	host: { 'data-slot': 'dialog-header' },
})
export class FrgDialogHeader {
	constructor() {
		classes(() => 'forge-dialog-header flex flex-col');
	}
}
