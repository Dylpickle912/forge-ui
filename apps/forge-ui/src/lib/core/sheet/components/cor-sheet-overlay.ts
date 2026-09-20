import { Component, ViewEncapsulation } from '@angular/core';
import { provideCustomClassSettableExisting } from '../../../helpers/custom-element-class-settable';
import { CorDialogOverlay } from '../../dialog/components/cor-dialog-overlay';

@Component({
	selector: 'cor-sheet-overlay',
	providers: [provideCustomClassSettableExisting(() => CorSheetOverlay)],
	template: '',
	encapsulation: ViewEncapsulation.None,
})
export class CorSheetOverlay extends CorDialogOverlay {

}
