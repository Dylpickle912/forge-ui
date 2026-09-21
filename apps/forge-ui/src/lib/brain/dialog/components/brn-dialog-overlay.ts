import { Component, effect, inject, input, untracked, ViewEncapsulation } from '@angular/core';
import { provideCustomClassSettableExisting } from '../../../helpers/custom-element-class-settable';
import { BrnDialog } from './brn-dialog';

@Component({
	selector: 'brn-dialog-overlay',
	template: '',
	providers: [provideCustomClassSettableExisting(() => BrnDialogOverlay)],
	encapsulation: ViewEncapsulation.None,
})
export class BrnDialogOverlay {
	private readonly _corDialog = inject(BrnDialog);

	public readonly className = input<string | null | undefined>(undefined, {
		alias: 'class',
	});

	public setClassToCustomElement(newClass: string): void {
		this._corDialog.setOverlayClass(newClass);
	}

	constructor() {
		effect(() => {
			if (!this._corDialog) return;
			const newClass = this.className();
			untracked(() => this._corDialog.setOverlayClass(newClass));
		});
	}
}
