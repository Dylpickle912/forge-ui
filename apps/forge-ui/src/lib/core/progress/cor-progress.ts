import { computed, Directive, input, numberAttribute } from '@angular/core';
import { NumberInput } from '@angular/cdk/coercion';

/**
 * Headless progress bar.
 *
 * `value` may be null, which is the indeterminate state — the operation is running but nobody
 * knows how far along it is. That is a genuinely different thing from zero, and conflating the
 * two produces a bar that sits empty and looks stuck.
 *
 * Indeterminate omits `aria-valuenow` entirely, which is what tells assistive tech the amount
 * is unknown rather than reporting a misleading number.
 */
@Directive({
	selector: '[corProgress]',
	exportAs: 'corProgress',
	host: {
		role: 'progressbar',
		'[attr.aria-valuemin]': 'min()',
		'[attr.aria-valuemax]': 'max()',
		'[attr.aria-valuenow]': 'value()',
		'[attr.aria-valuetext]': 'valueText()',
		'[attr.data-state]': 'indeterminate() ? "indeterminate" : "determinate"',
	},
})
export class CorProgress {
	/** Null means indeterminate: running, with no idea how far. */
	public readonly value = input<number | null>(null);
	public readonly min = input<number, NumberInput>(0, { transform: numberAttribute });
	public readonly max = input<number, NumberInput>(100, { transform: numberAttribute });

	/** Overrides the spoken value, for when a percentage is not the useful unit. */
	public readonly valueTextOverride = input<string | undefined>(undefined, { alias: 'valueText' });

	public readonly indeterminate = computed(() => this.value() === null);

	/** Clamped, so a value outside the range cannot draw a bar past its own track. */
	private readonly _clamped = computed(() => {
		const value = this.value();
		if (value === null) return null;
		return Math.min(Math.max(value, this.min()), this.max());
	});

	/** 0–100, for the shell layer to size the fill with. */
	public readonly percent = computed(() => {
		const value = this._clamped();
		if (value === null) return 0;

		const span = this.max() - this.min();
		// A zero-width range has no meaningful percentage; treat it as complete rather than
		// dividing by zero and rendering NaN into the style attribute.
		if (span <= 0) return 100;
		return ((value - this.min()) / span) * 100;
	});

	public readonly valueText = computed(() => {
		if (this.valueTextOverride()) return this.valueTextOverride();
		if (this.indeterminate()) return undefined;
		return `${Math.round(this.percent())}%`;
	});
}
