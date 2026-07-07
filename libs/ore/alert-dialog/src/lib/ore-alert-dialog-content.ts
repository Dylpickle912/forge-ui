import { Directive } from '@angular/core';
import { provideExposesStateProviderExisting } from '@forge-ui/ore/core';
import { OreDialogContent } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreAlertDialogContent]',
	providers: [provideExposesStateProviderExisting(() => OreAlertDialogContent)],
})
export class OreAlertDialogContent<T extends Record<string, unknown>> extends OreDialogContent<T> {}
