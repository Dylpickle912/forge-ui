import { Directive, ElementRef, inject, input } from '@angular/core';
import { type OreOverlay, OreOverlayTrigger } from '@forge-ui/ore/overlay';
import type { OrePopover } from './ore-popover';

@Directive({
	selector: 'button[orePopoverTrigger],button[orePopoverTriggerFor]',
	host: {
		'[id]': 'id()',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': "state() === 'open' ? 'true': 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'overlayId()',
		'[type]': 'type()',
	},
})
export class OrePopoverTrigger extends OreOverlayTrigger {
	private readonly _host = inject(ElementRef, { host: true });

	public readonly orePopoverTriggerFor = input<OrePopover | undefined>(undefined);

	protected override getOverlay(): OreOverlay | undefined {
		return this.orePopoverTriggerFor() ?? super.getOverlay();
	}

	public override open(): void {
		const popover = this.getOverlay();
		if (!popover) return;

		popover.setOrigin(this._host.nativeElement);
		popover.open();
	}

	public override toggle(): void {
		const popover = this.getOverlay();
		if (!popover) return;

		popover.setOrigin(this._host.nativeElement);
		popover.toggle();
	}
}
