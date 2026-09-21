import { Directive } from '@angular/core';
import { BrnDialogClose } from '../dialog';

@Directive({
	selector: 'button[brnPopoverClose]'
})
export class BrnPopoverClose extends BrnDialogClose {}
