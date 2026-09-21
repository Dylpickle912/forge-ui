import { Directive } from '@angular/core';
import { BrnDialogClose } from '../../dialog/directives/brn-dialog-close';

@Directive({
	selector: 'button[brnSheetClose]',
})
export class BrnSheetClose extends BrnDialogClose {}
