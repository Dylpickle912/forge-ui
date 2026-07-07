import { Directive, effect, ElementRef, inject, input, linkedSignal } from '@angular/core';
import { OreOverlay } from '@forge-ui/ore/overlay';
import { OrePopover } from '@forge-ui/ore/popover';

@Directive({ selector: '[frgDatePickerAnchor]' })
export class FrgDatePickerAnchor {
	private readonly _host = inject(ElementRef, { host: true });
	private readonly _oreOverlay = inject(OreOverlay, { optional: true });

	public readonly frgDatePickerAnchorForInput = input<OrePopover | undefined>(undefined, {
		alias: 'frgDatePickerAnchorFor',
	});

	public readonly frgDatePickerAnchorFor = linkedSignal(this.frgDatePickerAnchorForInput);

	constructor() {
		effect(() => {
			this.frgDatePickerAnchorFor()?.setOrigin(this._host.nativeElement);
		});

		this._oreOverlay?.setOrigin(this._host.nativeElement);
	}
}
