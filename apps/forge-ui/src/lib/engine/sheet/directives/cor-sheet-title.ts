import { Directive } from '@angular/core';
import { CorDialogTitle } from '../../dialog/directives/cor-dialog-title';

@Directive({
	selector: '[corSheetTitle]',
	host: {
		'[id]': 'id()',
	}
})
export class CorSheetTitle extends CorDialogTitle {}
