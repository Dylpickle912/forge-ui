import { Directive } from '@angular/core';
import { provideExposesStateProviderExisting } from '@forge-ui/ore/core';
import { OreOverlayContent } from '@forge-ui/ore/overlay';

@Directive({
	selector: '[orePopoverContent]',
	providers: [provideExposesStateProviderExisting(() => OrePopoverContent)],
})
export class OrePopoverContent<T extends Record<string, unknown>> extends OreOverlayContent<T> {}
