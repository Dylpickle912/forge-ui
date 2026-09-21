import { Directive, effect, inject, signal, untracked } from '@angular/core';
import { BrnDialogRef } from '../classes/brn-dialog-ref';

@Directive({
	selector: '[brnDialogDescription]',
	host: {
		'[id]': 'id()',
	}
})
export class BrnDialogDescription {
	private readonly _corDialogRef = inject(BrnDialogRef);

	protected readonly id = signal(`brn-dialog-description-${this._corDialogRef?.dialogId}`);

	constructor() {
		effect(() => {
			const id = this.id();
			untracked(() => this._corDialogRef.setAriaDescribedBy(id));
		});
	}
}
