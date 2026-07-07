import { computed, Directive, inject, input, TemplateRef } from '@angular/core';
import { provideExposesStateProviderExisting } from '@forge-ui/ore/core';
import { OreOverlay } from './ore-overlay';
import { OreOverlayRef } from './ore-overlay-ref';

@Directive({
	selector: '[oreOverlayContent]',
	providers: [provideExposesStateProviderExisting(() => OreOverlayContent)],
})
export class OreOverlayContent<T extends Record<string, unknown>> {
	private readonly _oreOverlay = inject<OreOverlay<unknown, T>>(OreOverlay, { optional: true });
	private readonly _oreOverlayRef = inject(OreOverlayRef, { optional: true });
	private readonly _template = inject(TemplateRef);

	public readonly state = computed(() => this._oreOverlay?.stateComputed() ?? this._oreOverlayRef?.state() ?? 'closed');
	public readonly className = input<string | null | undefined>(undefined, { alias: 'class' });
	public readonly context = input<T | undefined>(undefined);

	constructor() {
		this._oreOverlay?.registerContent(this._template, this.context, this.className);
	}
}
