import { Component, effect, inject, input, untracked, ViewEncapsulation } from '@angular/core';
import { provideCustomClassSettableExisting } from '../../../helpers/custom-element-class-settable';
import { CorDialog } from './cor-dialog';

@Component({
	selector: 'cor-dialog-overlay',
	template: '',
	providers: [provideCustomClassSettableExisting(() => CorDialogOverlay)],
	encapsulation: ViewEncapsulation.None,
})
export class CorDialogOverlay {
	private readonly _corDialog = inject(CorDialog);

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
