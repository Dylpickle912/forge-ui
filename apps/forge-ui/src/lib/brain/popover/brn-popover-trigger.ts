import { Directive, effect, ElementRef, inject, input, untracked } from '@angular/core';
import { BrnDialogTrigger } from '../dialog';
import { BrnPopover } from './brn-popover';

@Directive({
	selector: 'button[brnPopoverTrigger],button[brnPopoverTriggerFor]',
	host: {
		'[id]': 'id()',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': "state() === 'open' ? 'true' : 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'dialogId',
	}
})
export class BrnPopoverTrigger extends BrnDialogTrigger {
	private readonly _host = inject(ElementRef, { host: true });

	public readonly brnPopoverTriggerFor = input<BrnPopover | undefined>(undefined, {
		alias: 'brnPopoverTriggerFor',
	});

	public readonly brnPopoverAttachTo = input<ElementRef | HTMLElement | undefined>(undefined);

	constructor() {
		super();

		// No early return when there is no popover above this button in the tree: a trigger
		// commonly sits beside the popover it opens and names it with brnPopoverTriggerFor,
		// and bailing out here skipped the effect below that wires that form up — the button
		// was left attached to nothing and clicking it did nothing at all.
		if (this._brnDialog) {
			this._brnDialog.mutableAttachTo.set(this._host.nativeElement);
			this._brnDialog.mutableCloseOnOutsidePointerEvents.set(true);
		}

		effect(() => {
			const attachToValue = this.brnPopoverAttachTo();
			// brnDialogTriggerForState is what makes this work for the subclasses. Menu and
			// Select name their overlay with an input of their own — brnMenuTriggerFor,
			// brnSelectTriggerFor — and register it there, so looking only at
			// brnPopoverTriggerFor found nothing and left the overlay with no element to
			// attach to. The CDK then falls back to a global position: the panel opens
			// centred in the viewport, and side, align and sideOffset are ignored.
			const brnDialog = this.brnPopoverTriggerFor() ?? this.brnDialogTriggerForState() ?? this._brnDialog;

			untracked(() => {
				if (!brnDialog) return;

				const element = this.resolveElement(attachToValue);
				brnDialog.mutableAttachTo.set(element);
				brnDialog.mutableCloseOnOutsidePointerEvents.set(true);

				this.mutableBrnDialogTriggerFor.set(brnDialog);
			});
		});
	}

	private resolveElement(attachTo: ElementRef | HTMLElement | undefined): HTMLElement {
		if (!attachTo) return this._host.nativeElement;
		if (attachTo instanceof ElementRef) return attachTo.nativeElement;
		return attachTo;
	}
}
