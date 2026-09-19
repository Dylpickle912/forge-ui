import { Directive } from '@angular/core';
import { CorDialogClose } from '../dialog';

@Directive({
	selector: 'button[corPopoverClose]'
})
export class CorPopoverClose extends CorDialogClose {}
