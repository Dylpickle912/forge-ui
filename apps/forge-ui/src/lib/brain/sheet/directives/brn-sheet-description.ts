import { Directive } from '@angular/core';
import { BrnDialogDescription } from '../../dialog/directives/brn-dialog-description';

@Directive({
	selector: '[brnSheetDescription]',
	host: {
		'[id]': 'id()',
	}
})
export class BrnSheetDescription extends BrnDialogDescription {}
