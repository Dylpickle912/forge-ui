import type { ConnectedPosition } from '@angular/cdk/overlay';

export type OreTooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export const BRN_TOOLTIP_POSITIONS_MAP: Record<OreTooltipPosition, ConnectedPosition> = {
	top: {
		originX: 'center',
		originY: 'top',
		overlayX: 'center',
		overlayY: 'bottom',
		offsetY: -8,
	},
	bottom: {
		originX: 'center',
		originY: 'bottom',
		overlayX: 'center',
		overlayY: 'top',
		offsetY: 8,
	},
	left: {
		originX: 'start',
		originY: 'center',
		overlayX: 'end',
		overlayY: 'center',
		offsetX: -8,
	},
	right: {
		originX: 'end',
		originY: 'center',
		overlayX: 'start',
		overlayY: 'center',
		offsetX: 8,
	},
};

/** Fallback order for each preferred position when it doesn't fit in the viewport. */
export const BRN_TOOLTIP_FALLBACK_POSITIONS: Record<OreTooltipPosition, OreTooltipPosition[]> = {
	top: ['bottom', 'right', 'left'],
	bottom: ['top', 'right', 'left'],
	left: ['right', 'top', 'bottom'],
	right: ['left', 'top', 'bottom'],
};

/** Map a resolved CDK ConnectedPosition back to a OreTooltipPosition, or null if no match. */
export function resolveTooltipPosition(pair: ConnectedPosition): OreTooltipPosition | null {
	for (const [pos, config] of Object.entries(BRN_TOOLTIP_POSITIONS_MAP)) {
		if (
			pair.originX === config.originX &&
			pair.originY === config.originY &&
			pair.overlayX === config.overlayX &&
			pair.overlayY === config.overlayY
		) {
			return pos as OreTooltipPosition;
		}
	}
	return null;
}
