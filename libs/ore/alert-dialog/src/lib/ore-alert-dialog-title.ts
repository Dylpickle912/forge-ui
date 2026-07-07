import { Directive } from '@angular/core';
import { OreDialogTitle } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreAlertDialogTitle]',
	hostDirectives: [OreDialogTitle],
})
export class OreAlertDialogTitle {}
