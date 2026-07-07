import { Directive } from '@angular/core';
import { provideCustomClassSettableExisting } from '@forge-ui/ore/core';
import { OreDialogOverlay } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreDrawerOverlay],ore-drawer-overlay',
	providers: [provideCustomClassSettableExisting(() => OreDrawerOverlay)],
})
export class OreDrawerOverlay extends OreDialogOverlay {}
