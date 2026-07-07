import { Directive } from '@angular/core';
import { OreAlertDialogContent } from '@forge-ui/ore/alert-dialog';

@Directive({
	selector: '[frgAlertDialogPortal]',
	hostDirectives: [{ directive: OreAlertDialogContent, inputs: ['context', 'class'] }],
})
export class FrgAlertDialogPortal {}
