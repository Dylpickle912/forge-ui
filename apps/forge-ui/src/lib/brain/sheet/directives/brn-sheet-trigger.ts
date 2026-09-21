import { Directive, inject, input } from '@angular/core';
import { BrnSheet } from '../components/brn-sheet';
import { BrnDialogTrigger } from '../../dialog';

@Directive({
	selector: 'button[brnSheetTrigger]',
})
export class BrnSheetTrigger extends BrnDialogTrigger {
	private readonly _sheet = inject(BrnSheet, { optional: true });

	public readonly side = input<'top' | 'bottom' | 'left' | 'right' | undefined>(undefined);

	override open(): void {
		const side = this.side();
		if (this._sheet && side) this._sheet.sideState.set(side);
		super.open();
	}
}
