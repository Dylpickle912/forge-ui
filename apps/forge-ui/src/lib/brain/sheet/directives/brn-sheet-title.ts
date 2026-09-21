import { Directive } from '@angular/core';
import { BrnDialogTitle } from '../../dialog/directives/brn-dialog-title';

@Directive({
	selector: '[brnSheetTitle]',
	host: {
		'[id]': 'id()',
	}
})
export class BrnSheetTitle extends BrnDialogTitle {}
