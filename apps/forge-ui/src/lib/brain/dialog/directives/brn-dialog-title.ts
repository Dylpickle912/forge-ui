import { Directive, effect, inject, signal, untracked } from '@angular/core';
import { BrnDialogRef } from '../classes/brn-dialog-ref';

@Directive({
	selector: '[brnDialogTitle]',
	host: {
		'[id]': 'id()',
	}
})
export class BrnDialogTitle {
	private readonly _brnDialogRef = inject(BrnDialogRef);

	protected readonly id = signal(`brn-dialog-title-${this._brnDialogRef?.dialogId}`);

	constructor() {
		effect(() => {
			const id = this.id();
			untracked(() => this._brnDialogRef.setAriaLabelledBy(id));
		});
	}
}
