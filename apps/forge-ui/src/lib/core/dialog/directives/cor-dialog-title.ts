import { Directive, effect, inject, signal, untracked } from '@angular/core';
import { CorDialogRef } from '../classes/cor-dialog-ref';

@Directive({
	selector: '[corDialogTitle]',
	host: {
		'[id]': 'id()',
	}
})
export class CorDialogTitle {
	private readonly _corDialogRef = inject(CorDialogRef);

	protected readonly id = signal(`cor-dialog-title-${this._corDialogRef?.dialogId}`);

	constructor() {
		effect(() => {
			const id = this.id();
			untracked(() => this._corDialogRef.setAriaLabelledBy(id));
		});
	}
}
