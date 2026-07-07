import { Directive, inject } from '@angular/core';
import {
	type ExposesSide,
	provideExposedSideProviderExisting,
	provideExposesStateProviderExisting,
} from '@forge-ui/ore/core';
import { OreDialogContent } from '@forge-ui/ore/dialog';
import { OreDrawer } from './ore-drawer';

@Directive({
	selector: '[oreDrawerContent]',
	providers: [
		provideExposesStateProviderExisting(() => OreDrawerContent),
		provideExposedSideProviderExisting(() => OreDrawerContent),
	],
})
export class OreDrawerContent<T extends Record<string, unknown>> extends OreDialogContent<T> implements ExposesSide {
	public readonly side = inject(OreDrawer).direction;
}
