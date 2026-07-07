import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDialogFooter],frg-dialog-footer',
	host: { 'data-slot': 'dialog-footer' },
})
export class FrgDialogFooter {
	constructor() {
		classes(() => 'forge-dialog-footer flex flex-col-reverse gap-2 sm:flex-row sm:justify-end');
	}
}
