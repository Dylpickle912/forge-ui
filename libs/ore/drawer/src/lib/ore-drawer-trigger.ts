import { Directive, inject, input } from '@angular/core';
import { OreDialogTrigger } from '@forge-ui/ore/dialog';
import { OreDrawer } from './ore-drawer';

@Directive({
	selector: 'button[oreDrawerTrigger]',
})
export class OreDrawerTrigger extends OreDialogTrigger {
	private readonly _drawer = inject(OreDrawer, { optional: true });

	public readonly direction = input<'bottom' | 'top' | 'left' | 'right' | undefined>(undefined);

	override open() {
		const direction = this.direction();
		if (this._drawer && direction) {
			this._drawer.direction.set(direction);
		}
		super.open();
	}
}
