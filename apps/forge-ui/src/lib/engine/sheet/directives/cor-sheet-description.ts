import { Directive } from '@angular/core';
import { CorDialogDescription } from '../../dialog/directives/cor-dialog-description';

@Directive({
	selector: '[corSheetDescription]',
	host: {
		'[id]': 'id()',
	}
})
export class CorSheetDescription extends CorDialogDescription {}
