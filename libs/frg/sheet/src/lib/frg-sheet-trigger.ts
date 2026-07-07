import { Directive } from '@angular/core';
import { OreSheetTrigger } from '@forge-ui/ore/sheet';

@Directive({
	selector: 'button[frgSheetTrigger]',
	hostDirectives: [{ directive: OreSheetTrigger, inputs: ['id', 'side', 'type'] }],
	host: { 'data-slot': 'sheet-trigger' },
})
export class FrgSheetTrigger {}
