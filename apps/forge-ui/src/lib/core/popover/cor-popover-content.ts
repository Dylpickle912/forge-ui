import { Directive } from '@angular/core';
import { CorDialogPanel } from '../dialog';
import { provideExposesStateProviderExisting } from '../../helpers/exposes-state';

@Directive({
	selector: '[corPopoverContent]',
	providers: [provideExposesStateProviderExisting(() => CorPopoverContent)]
})
export class CorPopoverContent<T> extends CorDialogPanel<T> {}
