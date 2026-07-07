import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSheetHeader],frg-sheet-header',
	host: { 'data-slot': 'sheet-header' },
})
export class FrgSheetHeader {
	constructor() {
		classes(() => 'forge-sheet-header flex flex-col');
	}
}
