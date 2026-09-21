import { Component, effect, forwardRef, input, linkedSignal, untracked, ViewEncapsulation } from '@angular/core';
import { BrnDialog } from '../../dialog/components/brn-dialog';

@Component({
	selector: 'brn-sheet',
	template: '<ng-content />',
	providers: [
		{
			provide: BrnDialog,
			useExisting: forwardRef(() => BrnSheet),
		}
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'brnSheet',
})
export class BrnSheet extends BrnDialog{
	public readonly side = input<'top' | 'bottom' | 'left' | 'right'>('top');
	public readonly sideState = linkedSignal(() => this.side());

	constructor() {
		super();

		effect(() => {
			const side = this.sideState();
			untracked(() => {
				if (side === 'top') {
					this.mutablePositionStrategy.set(this.positionBuilder.global().top());
				} else if (side === 'bottom') {
					this.mutablePositionStrategy.set(this.positionBuilder.global().bottom());
				} else if (side === 'left') {
					this.mutablePositionStrategy.set(this.positionBuilder.global().left());
				} else if (side === 'right') {
					this.mutablePositionStrategy.set(this.positionBuilder.global().right());
				}
			});
		});
	}
}
