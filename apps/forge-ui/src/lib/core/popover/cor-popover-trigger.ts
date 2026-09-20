import { Directive, effect, ElementRef, inject, input, untracked } from '@angular/core';
import { CorDialogTrigger } from '../dialog';
import { CorPopover } from './cor-popover';

@Directive({
	selector: 'button[corPopoverTrigger],button[corPopoverTriggerFor]',
	host: {
		'[id]': 'id()',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': "state() === 'open' ? 'true' : 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'dialogId',
	}
})
export class CorPopoverTrigger extends CorDialogTrigger {
	private readonly _host = inject(ElementRef, { host: true });

	public readonly corPopoverTriggerFor = input<CorPopover | undefined>(undefined, {
		alias: 'corPopoverTriggerFor',
	});

	public readonly corPopoverAttachTo = input<ElementRef | HTMLElement | undefined>(undefined);

	constructor() {
		super();

		if (!this._corDialog) return;
		this._corDialog.mutableAttachTo.set(this._host.nativeElement);
		this._corDialog.mutableCloseOnOutsidePointerEvents.set(true);

		effect(() => {
			const attachToValue = this.corPopoverAttachTo();
			const corDialog = this.corPopoverTriggerFor() ?? this._corDialog;

			untracked(() => {
				if (!corDialog) return;

				const element = this.resolveElement(attachToValue);
				corDialog.mutableAttachTo.set(element);
				corDialog.mutableCloseOnOutsidePointerEvents.set(true);

				this.mutableCorDialogTriggerFor.set(corDialog);
			});
		});
	}

	private resolveElement(attachTo: ElementRef | HTMLElement | undefined): HTMLElement {
		if (!attachTo) return this._host.nativeElement;
		if (attachTo instanceof ElementRef) return attachTo.nativeElement;
		return attachTo;
	}
}
