import { Directive } from '@angular/core';
import { OreAlertDialogTitle } from '@forge-ui/ore/alert-dialog';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertDialogTitle]',
	hostDirectives: [OreAlertDialogTitle],
	host: { 'data-slot': 'alert-dialog-title' },
})
export class FrgAlertDialogTitle {
	constructor() {
		classes(() => 'forge-alert-dialog-title');
	}
}
