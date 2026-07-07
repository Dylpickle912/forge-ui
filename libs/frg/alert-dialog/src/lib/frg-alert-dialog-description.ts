import { Directive } from '@angular/core';
import { OreAlertDialogDescription } from '@forge-ui/ore/alert-dialog';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertDialogDescription]',
	hostDirectives: [OreAlertDialogDescription],
	host: { 'data-slot': 'alert-dialog-description' },
})
export class FrgAlertDialogDescription {
	constructor() {
		classes(() => 'forge-alert-dialog-description');
	}
}
