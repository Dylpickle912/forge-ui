import { Directive, forwardRef, input, linkedSignal } from '@angular/core';
import { OreDialog } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreDrawer],ore-drawer',
	exportAs: 'oreDrawer',
	providers: [
		{
			provide: OreDialog,
			useExisting: forwardRef(() => OreDrawer),
		},
	],
})
export class OreDrawer extends OreDialog {
	public readonly directionInput = input<'bottom' | 'top' | 'left' | 'right'>('bottom', { alias: 'direction' });
	public readonly direction = linkedSignal(this.directionInput);

	protected override getPositionStrategy() {
		switch (this.direction()) {
			case 'bottom':
				return this._positionBuilder.global().bottom();
			case 'top':
				return this._positionBuilder.global().top();
			case 'left':
				return this._positionBuilder.global().left();
			case 'right':
				return this._positionBuilder.global().right();
		}
	}
}
