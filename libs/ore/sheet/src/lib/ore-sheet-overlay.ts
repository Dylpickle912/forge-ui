import { Directive } from '@angular/core';
import { provideCustomClassSettableExisting } from '@forge-ui/ore/core';
import { OreDialogOverlay } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreSheetOverlay],ore-sheet-overlay',
	providers: [provideCustomClassSettableExisting(() => OreSheetOverlay)],
})
export class OreSheetOverlay extends OreDialogOverlay {}
