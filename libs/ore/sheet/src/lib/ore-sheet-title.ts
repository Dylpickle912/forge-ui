import { Directive } from '@angular/core';
import { OreDialogTitle } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreSheetTitle]',
	hostDirectives: [OreDialogTitle],
})
export class OreSheetTitle {}
