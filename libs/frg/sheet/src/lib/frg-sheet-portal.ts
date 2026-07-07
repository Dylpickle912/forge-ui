import { Directive } from '@angular/core';
import { OreSheetContent } from '@forge-ui/ore/sheet';

@Directive({
	selector: '[frgSheetPortal]',
	hostDirectives: [{ directive: OreSheetContent, inputs: ['context', 'class'] }],
})
export class FrgSheetPortal {}
