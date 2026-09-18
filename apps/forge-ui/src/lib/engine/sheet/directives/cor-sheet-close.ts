import { Directive } from '@angular/core';
import { CorDialogClose } from '../../dialog/directives/cor-dialog-close';

@Directive({
	selector: 'button[corSheetClose]',
})
export class CorSheetClose extends CorDialogClose {}
