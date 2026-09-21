import { Directive, inject } from '@angular/core';
import { ExposesState, provideExposesStateProviderExisting } from '../../../helpers/exposes-state';
import { BrnDialogPanel } from '../../dialog/directives/brn-dialog-panel';
import { BrnSheet } from '../components/brn-sheet';
import { provideExposedSideProviderExisting } from '../../../helpers/exposes-side';

@Directive({
	selector: '[brnSheetContent]',
	providers: [
		provideExposesStateProviderExisting(() => BrnSheetContent),
		provideExposedSideProviderExisting(() => BrnSheetContent),
	]
})
export class BrnSheetContent<T> extends BrnDialogPanel<T> implements ExposesState {
	public readonly side = inject(BrnSheet).sideState;
}
