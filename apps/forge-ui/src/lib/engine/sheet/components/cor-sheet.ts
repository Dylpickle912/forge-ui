import { Component, effect, forwardRef, input, linkedSignal, untracked, ViewEncapsulation } from '@angular/core';
import { CorDialog } from '../../dialog/components/cor-dialog';

@Component({
	selector: 'cor-sheet',
	template: '<ng-content />',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => CorSheet),
		}
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'corSheet',
})
export class CorSheet extends CorDialog{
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
