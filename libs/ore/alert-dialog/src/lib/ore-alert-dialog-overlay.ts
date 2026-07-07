import { Directive } from '@angular/core';
import { provideCustomClassSettableExisting } from '@forge-ui/ore/core';
import { OreDialogOverlay } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreAlertDialogOverlay],ore-alert-dialog-overlay',
	providers: [provideCustomClassSettableExisting(() => OreAlertDialogOverlay)],
})
export class OreAlertDialogOverlay extends OreDialogOverlay {}
