import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertDialogMedia],frg-alert-dialog-media',
	host: { 'data-slot': 'alert-dialog-media' },
})
export class FrgAlertDialogMedia {
	constructor() {
		classes(() => 'forge-alert-dialog-media');
	}
}
