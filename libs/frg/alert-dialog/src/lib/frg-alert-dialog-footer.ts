import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertDialogFooter],frg-alert-dialog-footer',
	host: { 'data-slot': 'alert-dialog-footer' },
})
export class FrgAlertDialogFooter {
	constructor() {
		classes(
			() =>
				'forge-alert-dialog-footer flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end',
		);
	}
}
