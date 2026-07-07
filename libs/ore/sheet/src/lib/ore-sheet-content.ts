import { Directive, inject } from '@angular/core';
import {
	type ExposesSide,
	provideExposedSideProviderExisting,
	provideExposesStateProviderExisting,
} from '@forge-ui/ore/core';
import { OreDialogContent } from '@forge-ui/ore/dialog';
import { OreSheet } from './ore-sheet';

@Directive({
	selector: '[oreSheetContent]',
	providers: [
		provideExposesStateProviderExisting(() => OreSheetContent),
		provideExposedSideProviderExisting(() => OreSheetContent),
	],
})
export class OreSheetContent<T extends Record<string, unknown>> extends OreDialogContent<T> implements ExposesSide {
	public readonly side = inject(OreSheet).sideState;
}
