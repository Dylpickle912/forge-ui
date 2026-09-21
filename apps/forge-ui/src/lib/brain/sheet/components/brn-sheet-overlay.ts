import { Component, ViewEncapsulation } from '@angular/core';
import { provideCustomClassSettableExisting } from '../../../helpers/custom-element-class-settable';
import { BrnDialogOverlay } from '../../dialog/components/brn-dialog-overlay';

@Component({
	selector: 'brn-sheet-overlay',
	providers: [provideCustomClassSettableExisting(() => BrnSheetOverlay)],
	template: '',
	encapsulation: ViewEncapsulation.None,
})
export class BrnSheetOverlay extends BrnDialogOverlay {

}
