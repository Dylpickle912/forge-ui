import { Directive } from '@angular/core';
import { OreSheetDescription } from '@forge-ui/ore/sheet';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSheetDescription]',
	hostDirectives: [OreSheetDescription],
	host: { 'data-slot': 'sheet-description' },
})
export class FrgSheetDescription {
	constructor() {
		classes(() => 'forge-sheet-description');
	}
}
