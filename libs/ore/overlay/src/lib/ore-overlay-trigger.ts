import { computed, Directive, inject, input } from '@angular/core';
import { OreOverlay } from './ore-overlay';
import { OreOverlayRef } from './ore-overlay-ref';
import type { OreOverlayState } from './ore-overlay-state';

let triggerIdSequence = 0;

@Directive({
	selector: 'button[oreOverlayTrigger],button[oreOverlayTriggerFor]',
	exportAs: 'oreOverlayTrigger',
	host: {
		'[id]': 'id()',
		'(click)': 'toggle()',
		'[attr.aria-expanded]': "state() === 'open' ? 'true' : 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'overlayId()',
		'[type]': 'type()',
	},
})
export class OreOverlayTrigger {
	private readonly _injectedOverlay = inject(OreOverlay, { optional: true });
	private readonly _overlayRef = inject(OreOverlayRef, { optional: true });

	public readonly id = input<string>(`ore-overlay-trigger-${++triggerIdSequence}`);
	public readonly type = input<'button' | 'submit' | 'reset'>('button');
	public readonly oreOverlayTriggerFor = input<OreOverlay | undefined>(undefined);

	public readonly state = computed<OreOverlayState>(
		() => this.getOverlay()?.stateComputed() ?? this._overlayRef?.state() ?? 'closed',
	);
	public readonly overlayId = computed(() => this.getOverlay()?.id() ?? this._overlayRef?.id ?? null);

	protected getOverlay(): OreOverlay | undefined {
		return this.oreOverlayTriggerFor() ?? this._injectedOverlay ?? undefined;
	}

	public open(): void {
		this.getOverlay()?.open();
	}

	public toggle(): void {
		this.getOverlay()?.toggle();
	}
}
