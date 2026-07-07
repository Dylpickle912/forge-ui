import { Directive } from '@angular/core';
import { OreDialogDescription } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreAlertDialogDescription]',
	hostDirectives: [OreDialogDescription],
})
export class OreAlertDialogDescription {}
