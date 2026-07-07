import { Directive } from '@angular/core';
import { OreSheetClose } from '@forge-ui/ore/sheet';

@Directive({
	selector: 'button[frgSheetClose]',
	hostDirectives: [OreSheetClose],
	host: { 'data-slot': 'sheet-close' },
})
export class FrgSheetClose {}
