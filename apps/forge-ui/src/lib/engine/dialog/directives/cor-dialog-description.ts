import { Directive, effect, inject, signal, untracked } from '@angular/core';
import { CorDialogRef } from '../classes/cor-dialog-ref';

@Directive({
	selector: '[corDialogDescription]',
	host: {
		'[id]': 'id()',
	}
})
export class CorDialogDescription {
	private readonly _corDialogRef = inject(CorDialogRef);

	protected readonly id = signal(`cor-dialog-description-${this._corDialogRef?.dialogId}`);

	constructor() {
		effect(() => {
			const id = this.id();
			untracked(() => this._corDialogRef.setAriaDescribedBy(id));
		});
	}
}
