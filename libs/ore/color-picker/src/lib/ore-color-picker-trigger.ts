import { Directive, ElementRef, inject } from '@angular/core';
import { OreOverlay } from '@forge-ui/ore/overlay';
import { injectOreColorPickerBase } from './ore-color-picker.token';

/** Button that toggles the picker panel. Anchors the popover to itself. */
@Directive({
	selector: 'button[oreColorPickerTrigger]',
	exportAs: 'oreColorPickerTrigger',
	host: {
		type: 'button',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': '_isExpanded()',
		'[disabled]': '_disabled()',
		'(click)': 'toggle()',
	},
})
export class OreColorPickerTrigger {
	private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _oreOverlay = inject(OreOverlay, { optional: true });
	private readonly _picker = injectOreColorPickerBase();

	protected readonly _isExpanded = this._picker.isExpanded;
	protected readonly _disabled = this._picker.disabledState;

	/** The current colour, for painting the trigger swatch. */
	public readonly color = this._picker.hex;

	constructor() {
		this._oreOverlay?.setOrigin(this._host.nativeElement);
	}

	protected toggle(): void {
		this._picker.toggle();
	}
}
