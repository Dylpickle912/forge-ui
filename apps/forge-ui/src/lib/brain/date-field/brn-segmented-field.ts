import { InjectionToken, Signal } from '@angular/core';
import type { BrnDateSegmentType, BrnHourCycle } from '../calendar-system/brn-calendar-system';
import type { SegmentRange } from './brn-date-field-parts';

/**
 * What a segment needs from the field it belongs to.
 *
 * A date field and a time field are the same control over different segments, and one segment
 * implementation for both is the only way the two stay identical to use — the alternative is
 * two copies of the typing, spinning and roving-focus rules that drift apart the first time
 * one of them is fixed.
 */
export interface BrnSegmentedField {
	readonly disabled: Signal<boolean>;
	readonly readonly: Signal<boolean>;
	readonly hourCycle: Signal<BrnHourCycle>;

	label(type: BrnDateSegmentType): string;
	text(type: BrnDateSegmentType): string;
	isFilled(type: BrnDateSegmentType): boolean;
	isFocused(type: BrnDateSegmentType): boolean;
	range(type: BrnDateSegmentType): SegmentRange;
	ariaValueNow(type: BrnDateSegmentType): number | null;
	ariaValueText(type: BrnDateSegmentType): string;
	indexOf(type: BrnDateSegmentType): number;

	registerSegment(type: BrnDateSegmentType, element: HTMLElement): void;
	unregisterSegment(type: BrnDateSegmentType): void;

	focusSegment(type: BrnDateSegmentType): void;
	focusIndex(index: number): void;
	move(delta: number): void;
	moveToEdge(edge: 'first' | 'last'): void;

	spin(type: BrnDateSegmentType, delta: 1 | -1): void;
	typeDigit(type: BrnDateSegmentType, digit: string): void;
	setDayPeriod(period: 'AM' | 'PM'): void;
	clear(type: BrnDateSegmentType): void;
	markTouched(): void;
}

export const BRN_SEGMENTED_FIELD = new InjectionToken<BrnSegmentedField>('BrnSegmentedField');
