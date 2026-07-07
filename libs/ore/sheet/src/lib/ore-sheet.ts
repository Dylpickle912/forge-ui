import { Directive, forwardRef, input, linkedSignal } from '@angular/core';
import { OreDialog } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreSheet],ore-sheet',
	exportAs: 'oreSheet',
	providers: [
		{
			provide: OreDialog,
			useExisting: forwardRef(() => OreSheet),
		},
	],
})
export class OreSheet extends OreDialog {
	/** Specifies the side of the screen where the sheet will appear. */
	public readonly side = input<'top' | 'bottom' | 'left' | 'right'>('top');
	public readonly sideState = linkedSignal(this.side);

	protected override getPositionStrategy() {
		switch (this.sideState()) {
			case 'bottom':
				return this._positionBuilder.global().bottom();
			case 'left':
				return this._positionBuilder.global().left();
			case 'right':
				return this._positionBuilder.global().right();
			case 'top':
				return this._positionBuilder.global().top();
		}
	}
}
