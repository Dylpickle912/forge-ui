import { computed, Directive, effect, HostListener, inject, input, linkedSignal } from '@angular/core';
import { BrnDialog } from '../components/brn-dialog';
import { BrnDialogRef } from '../classes/brn-dialog-ref';
import { BrnDialogState } from '../types/brn-dialog-state';

let idSequence = 0;

export type BrnDialogTriggerType = 'click' | 'dblclick';

@Directive({
	selector: 'button[brnDialogTrigger],button[brnDialogTriggerFor]',
	host: {
		'[id]': 'id()',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': "state() === 'open' ? 'true' : 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'dialogId',
	},
	exportAs: 'brnDialogTrigger',
})
export class BrnDialogTrigger {
	protected _corDialog = inject(BrnDialog, { optional: true });
	protected readonly _corDialogRef = inject(BrnDialogRef, { optional: true });

	public readonly id = input(`brn-dialog-trigger-${++idSequence}`);
	public readonly triggerOn = input<BrnDialogTriggerType>('click');
	public readonly triggerFor = input<BrnDialog | undefined>(undefined, {
		alias: 'brnDialogTriggerFor'
	});

	public readonly mutableBrnDialogTriggerFor = linkedSignal(() => this.triggerFor());
	public readonly brnDialogTriggerForState = computed(() => this.mutableBrnDialogTriggerFor());

	public readonly dialogId = `brn-dialog-${this._corDialogRef?.dialogId ?? ++idSequence}`;

	public readonly state = computed<BrnDialogState>(() => {
		const dialogFromInput = this.brnDialogTriggerForState();
		if (dialogFromInput) return dialogFromInput.stateComputed();
		if (this._corDialog) return this._corDialog.stateComputed();
		if (this._corDialogRef) return this._corDialogRef.state();

		return 'closed';
	});

	constructor() {
		effect(() => {
			const brnDialog = this.brnDialogTriggerForState();
			if (!brnDialog) return;
			this._corDialog = brnDialog;
		});
	}

	@HostListener('click', ['$event'])
	public onClick(_event: MouseEvent): void {
		if (this.triggerOn() === 'click') this.open();
	}

	@HostListener('dblclick', ['$event'])
	public onDoubleClick(_event: MouseEvent): void {
		if (this.triggerOn() === 'dblclick') this.open();
	}

	public open(): void {
		this._corDialog?.open();
	}
}
