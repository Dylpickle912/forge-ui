import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertDialogHeader],frg-alert-dialog-header',
	host: { 'data-slot': 'alert-dialog-header' },
})
export class FrgAlertDialogHeader {
	constructor() {
		classes(() => 'forge-alert-dialog-header');
	}
}
