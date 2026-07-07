import { Directive } from '@angular/core';
import { OreSheetTitle } from '@forge-ui/ore/sheet';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSheetTitle]',
	hostDirectives: [OreSheetTitle],
	host: { 'data-slot': 'sheet-title' },
})
export class FrgSheetTitle {
	constructor() {
		classes(() => 'forge-sheet-title');
	}
}
