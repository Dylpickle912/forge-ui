import { CorDialogDefaultOptions, provideCorDialogDefaultOptions } from '../dialog/cor-dialog-token';
import { Component, computed, effect, forwardRef, input, untracked, ViewEncapsulation } from '@angular/core';
import { CorDialog } from '../dialog';
import { numberOrUndefinedAttribute } from '../../helpers/number-or-undefined.attribute';

export const COR_POPOVER_DIALOG_DEFAULT_OPTIONS: Partial<CorDialogDefaultOptions> = {
	hasBackdrop: false,
	scrollStrategy: 'reposition',
	closeOnOutsidePointerEvents: true,
};

export type CorPopoverSide = 'top' | 'right' | 'bottom' | 'left';
export type CorPopoverAlign = 'start' | 'center' | 'end';
export type VerticalAlign = 'top' | 'center' | 'bottom';

@Component({
	selector: 'cor-popover',
	template: '<ng-content />',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => CorPopover),
		},
		provideCorDialogDefaultOptions(COR_POPOVER_DIALOG_DEFAULT_OPTIONS),
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'corPopover',
})
export class CorPopover extends CorDialog {
	public readonly side = input<CorPopoverSide>('bottom');
	public readonly align = input<CorPopoverAlign>('center');
	public readonly sideOffset = input<number | undefined>(undefined, {
		transform: numberOrUndefinedAttribute,
	});
	public readonly alignOffset = input<number | undefined>(undefined, {
		transform: numberOrUndefinedAttribute,
	});

	private readonly effectiveSideOffset = computed(() => this.sideOffset() ?? 5);
	private readonly effectiveAlignOffset = computed(() => this.alignOffset() ?? 0);

	constructor() {
		super();

		this.setAriaDescribedBy('');
		this.setAriaLabelledBy('');

		effect(() => {
			const side = this.side();
			const align = this.align();
			const sideOffset = this.effectiveSideOffset();
			const alignOffset = this.effectiveAlignOffset();
			untracked(() => {
				this.updatePositions(side, align);
				this.applyOffsets(sideOffset, alignOffset, side);
			});
		});
	}

	private updatePositions(side: CorPopoverSide, align: CorPopoverAlign): void {
		const verticalAlign: VerticalAlign = align === 'start' ? 'top' : align === 'end' ? 'bottom' : 'center';
		const horizontalAlign = align;

		switch (side) {
			case 'top':
				this.mutableAttachPositions.set([
					{
						originX: horizontalAlign,
						originY: 'top',
						overlayX: horizontalAlign,
						overlayY: 'bottom',
					},
					{
						originX: horizontalAlign,
						originY: 'bottom',
						overlayX: horizontalAlign,
						overlayY: 'top',
					}
				]);
				break;
			case 'bottom':
				this.mutableAttachPositions.set([
					{
						originX: horizontalAlign,
						originY: 'bottom',
						overlayX: horizontalAlign,
						overlayY: 'top',
					},
					{
						originX: horizontalAlign,
						originY: 'top',
						overlayX: horizontalAlign,
						overlayY: 'bottom',
					}
				]);
				break;
			case 'left':
				this.mutableAttachPositions.set([
					{
						originX: 'start',
						originY: verticalAlign,
						overlayX: 'end',
						overlayY: verticalAlign,
					},
					{
						originX: 'end',
						originY: verticalAlign,
						overlayX: 'start',
						overlayY: verticalAlign
					}
				]);
				break;
			case 'right':
				this.mutableAttachPositions.set([
					{
						originX: 'end',
						originY: verticalAlign,
						overlayX: 'start',
						overlayY: verticalAlign,
					},
					{
						originX: 'start',
						originY: verticalAlign,
						overlayX: 'end',
						overlayY: verticalAlign,
					}
				]);
				break;
		}
	}

	private applyOffsets(sideOffset: number, alignOffset: number, side: CorPopoverSide): void {
		this.mutableAttachPositions.update(positions => positions.map(position => {
			const isVerticalSide = side === 'top' || side === 'bottom';
			return {
				...position,
				offsetX: isVerticalSide ? alignOffset : position.originX === 'start' ? -sideOffset : sideOffset,
				offsetY: isVerticalSide ? (position.originY === 'top' ? -sideOffset : sideOffset) : alignOffset,
			};
		}));
	}
}
