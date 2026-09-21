import { Directive } from '@angular/core';
import { BrnDialogPanel } from '../dialog';
import { provideExposesStateProviderExisting } from '../../helpers/exposes-state';

@Directive({
	selector: '[brnPopoverContent]',
	providers: [provideExposesStateProviderExisting(() => BrnPopoverContent)]
})
export class BrnPopoverContent<T> extends BrnDialogPanel<T> {}
