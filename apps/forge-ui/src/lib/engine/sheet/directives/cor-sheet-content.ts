import { Directive, inject } from '@angular/core';
import { ExposesState, provideExposesStateProviderExisting } from '../../../helpers/exposes-state';
import { CorDialogPanel } from '../../dialog/directives/cor-dialog-panel';
import { CorSheet } from '../components/cor-sheet';
import { provideExposedSideProviderExisting } from '../../../helpers/exposes-side';

@Directive({
	selector: '[corSheetContent]',
	providers: [
		provideExposesStateProviderExisting(() => CorSheetContent),
		provideExposedSideProviderExisting(() => CorSheetContent),
	]
})
export class CorSheetContent<T> extends CorDialogPanel<T> implements ExposesState {
	public readonly side = inject(CorSheet).sideState;
}
