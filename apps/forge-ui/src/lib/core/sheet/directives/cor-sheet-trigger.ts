import { Directive, inject, input } from '@angular/core';
import { CorSheet } from '../components/cor-sheet';
import { CorDialogTrigger } from '../../dialog';

@Directive({
	selector: 'button[corSheetTrigger]',
})
export class CorSheetTrigger extends CorDialogTrigger {
	private readonly _sheet = inject(CorSheet, { optional: true });

	public readonly side = input<'top' | 'bottom' | 'left' | 'right' | undefined>(undefined);

	override open(): void {
		const side = this.side();
		if (this._sheet && side) this._sheet.sideState.set(side);
		super.open();
	}
}
