import { Directive, inject, input } from '@angular/core';
import { OreDialogTrigger } from '@forge-ui/ore/dialog';
import { OreSheet } from './ore-sheet';

@Directive({
	selector: 'button[oreSheetTrigger]',
})
export class OreSheetTrigger extends OreDialogTrigger {
	private readonly _sheet = inject(OreSheet, { optional: true });

	/** Override the side from where the sheet appears for this trigger. */
	public readonly side = input<'top' | 'bottom' | 'left' | 'right' | undefined>(undefined);

	override open() {
		const side = this.side();
		if (this._sheet && side) {
			this._sheet.sideState.set(side);
		}
		super.open();
	}
}
