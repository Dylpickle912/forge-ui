import { BrnDialogDefaultOptions, provideBrnDialogDefaultOptions } from '../dialog/brn-dialog-token';
import { Component, computed, effect, forwardRef, input, untracked, ViewEncapsulation } from '@angular/core';
import { BrnDialog } from '../dialog';
import { numberOrUndefinedAttribute } from '../../helpers/number-or-undefined.attribute';

export const BRN_POPOVER_DIALOG_DEFAULT_OPTIONS: Partial<BrnDialogDefaultOptions> = {
	hasBackdrop: false,
	scrollStrategy: 'reposition',
	closeOnOutsidePointerEvents: true,
};

export type BrnPopoverSide = 'top' | 'right' | 'bottom' | 'left';
export type BrnPopoverAlign = 'start' | 'center' | 'end';
export type VerticalAlign = 'top' | 'center' | 'bottom';

@Component({
	selector: 'brn-popover',
	template: '<ng-content />',
	providers: [
		{
			provide: BrnDialog,
			useExisting: forwardRef(() => BrnPopover),
		},
		provideBrnDialogDefaultOptions(BRN_POPOVER_DIALOG_DEFAULT_OPTIONS),
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'brnPopover',
})
export class BrnPopover extends BrnDialog {
	public readonly side = input<BrnPopoverSide>('bottom');
	public readonly align = input<BrnPopoverAlign>('center');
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

	private updatePositions(side: BrnPopoverSide, align: BrnPopoverAlign): void {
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

	private applyOffsets(sideOffset: number, alignOffset: number, side: BrnPopoverSide): void {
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
