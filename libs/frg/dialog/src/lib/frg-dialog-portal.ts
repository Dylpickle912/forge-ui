import { Directive } from '@angular/core';
import { OreDialogContent } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[frgDialogPortal]',
	hostDirectives: [{ directive: OreDialogContent, inputs: ['context', 'class'] }],
})
export class FrgDialogPortal {}
