import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSheetFooter],frg-sheet-footer',
	host: { 'data-slot': 'sheet-footer' },
})
export class FrgSheetFooter {
	constructor() {
		classes(() => 'forge-sheet-footer mt-auto flex flex-col');
	}
}
