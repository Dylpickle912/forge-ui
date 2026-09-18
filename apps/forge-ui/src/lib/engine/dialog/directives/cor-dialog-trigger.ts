import { computed, Directive, effect, HostListener, inject, input, linkedSignal } from '@angular/core';
import { CorDialog } from '../components/cor-dialog';
import { CorDialogRef } from '../classes/cor-dialog-ref';
import { CorDialogState } from '../types/cor-dialog-state';

let idSequence = 0;

export type CorDialogTriggerType = 'click' | 'dblclick';

@Directive({
	selector: 'button[corDialogTrigger],button[corDialogTriggerFor]',
	host: {
		'[id]': 'id()',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': "state() === 'open' ? 'true' : 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'dialogId',
	},
	exportAs: 'corDialogTrigger',
})
export class CorDialogTrigger {
	protected _corDialog = inject(CorDialog, { optional: true });
	protected readonly _corDialogRef = inject(CorDialogRef, { optional: true });

	public readonly id = input(`cor-dialog-trigger-${++idSequence}`);
	public readonly triggerOn = input<CorDialogTriggerType>('click');
	public readonly triggerFor = input<CorDialog | undefined>(undefined, {
		alias: 'corDialogTriggerFor'
	});

	public readonly mutableCorDialogTriggerFor = linkedSignal(() => this.triggerFor());
	public readonly corDialogTriggerForState = computed(() => this.mutableCorDialogTriggerFor());

	public readonly dialogId = `cor-dialog-${this._corDialogRef?.dialogId ?? ++idSequence}`;

	public readonly state = computed<CorDialogState>(() => {
		const dialogFromInput = this.corDialogTriggerForState();
		if (dialogFromInput) return dialogFromInput.stateComputed();
		if (this._corDialog) return this._corDialog.stateComputed();
		if (this._corDialogRef) return this._corDialogRef.state();

		return 'closed';
	});

	constructor() {
		effect(() => {
			const corDialog = this.corDialogTriggerForState();
			if (!corDialog) return;
			this._corDialog = corDialog;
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
