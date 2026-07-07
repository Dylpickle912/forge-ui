import { Directive } from '@angular/core';
import { OreDialogDescription } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreSheetDescription]',
	hostDirectives: [OreDialogDescription],
})
export class OreSheetDescription {}
