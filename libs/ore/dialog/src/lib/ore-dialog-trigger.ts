import { computed, Directive, inject, input } from '@angular/core';
import { OreDialog } from './ore-dialog';
import { OreDialogRef } from './ore-dialog-ref';
import type { OreDialogState } from './ore-dialog-state';

let triggerIdSequence = 0;

@Directive({
	selector: 'button[oreDialogTrigger],button[oreDialogTriggerFor]',
	exportAs: 'oreDialogTrigger',
	host: {
		'[id]': 'id()',
		'(click)': 'open()',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': "state() === 'open' ? 'true' : 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'dialogId()',
		'[type]': 'type()',
	},
})
export class OreDialogTrigger {
	private readonly _injectedDialog = inject(OreDialog, { optional: true });
	private readonly _dialogRef = inject(OreDialogRef, { optional: true });

	public readonly id = input<string>(`ore-dialog-trigger-${++triggerIdSequence}`);
	public readonly type = input<'button' | 'submit' | 'reset'>('button');
	public readonly oreDialogTriggerFor = input<OreDialog | undefined>(undefined, {
		alias: 'oreDialogTriggerFor',
	});

	public readonly state = computed<OreDialogState>(
		() => this.getDialog()?.stateComputed() ?? this._dialogRef?.state() ?? 'closed',
	);
	public readonly dialogId = computed(() => this.getDialog()?.id() ?? this._dialogRef?.id ?? null);

	protected getDialog(): OreDialog | undefined {
		return this.oreDialogTriggerFor() ?? this._injectedDialog ?? undefined;
	}

	public open(): void {
		this.getDialog()?.open();
	}
}
