import { computed, Directive, input, model, output, signal } from '@angular/core';

/** Which end of the range the next pick fills. */
export type BrnRangeEnd = 'start' | 'end';

export interface BrnRangeValue {
	readonly start: number | null;
	readonly end: number | null;
}

/**
 * Headless range: two values with an ordering rule and a notion of which end is being filled.
 *
 * Plain numbers, deliberately. A date range is two day numbers and a time range is two counts
 * of seconds into a day, and every rule worth having here — which is smaller, what lies
 * between, whether a value is inside — is the same arithmetic in both. One primitive for both
 * is not an abstraction for its own sake; it is the observation that there was only ever one
 * set of rules.
 */
@Directive({
	selector: '[brnRange]',
	exportAs: 'brnRange',
})
export class BrnRange {
	public readonly start = model<number | null>(null);
	public readonly end = model<number | null>(null);

	public readonly min = input<number | null>(null);
	public readonly max = input<number | null>(null);

	/** Called per candidate; return true to refuse it as either end. */
	public readonly valueDisabled = input<((value: number) => boolean) | null>(null);

	public readonly changed = output<BrnRangeValue>();

	private readonly _activeEnd = signal<BrnRangeEnd>('start');
	public readonly activeEnd = this._activeEnd.asReadonly();

	/**
	 * The value under the pointer, so the span can be shaded before the end is committed.
	 *
	 * Without it the calendar shows nothing at all between the first click and the second,
	 * which is exactly when the user is deciding.
	 */
	private readonly _preview = signal<number | null>(null);
	public readonly preview = this._preview.asReadonly();

	public readonly isComplete = computed(() => this.start() !== null && this.end() !== null);

	/** The end of the shaded span: the committed end, or the one being previewed. */
	public readonly effectiveEnd = computed(() => {
		const end = this.end();
		if (end !== null) return end;

		// Only preview once there is a start to measure from, and only forwards — a pointer
		// before the start is going to move the start, not stretch the range backwards.
		const start = this.start();
		const preview = this._preview();
		return start !== null && preview !== null && preview > start ? preview : null;
	});

	public isStart(value: number): boolean {
		return this.start() === value;
	}

	public isEnd(value: number): boolean {
		return this.end() === value;
	}

	/** Strictly between the two ends: the ends themselves are marked separately. */
	public isInRange(value: number): boolean {
		const start = this.start();
		const end = this.effectiveEnd();
		if (start === null || end === null) return false;

		return value > start && value < end;
	}

	public isDisabled(value: number): boolean {
		const min = this.min();
		const max = this.max();
		if (min !== null && value < min) return true;
		if (max !== null && value > max) return true;

		return this.valueDisabled()?.(value) ?? false;
	}

	public setPreview(value: number | null): void {
		this._preview.set(value);
	}

	/**
	 * Take a pick, filling the start and then the end.
	 *
	 * A second pick that lands before the start moves the start rather than refusing it: the
	 * user has clearly changed their mind about where the range begins, and making them clear
	 * the whole thing to say so is the kind of correctness nobody asked for.
	 */
	public select(value: number): void {
		if (this.isDisabled(value)) return;

		const start = this.start();

		if (this._activeEnd() === 'start' || start === null || this.end() !== null) {
			this.start.set(value);
			this.end.set(null);
			this._activeEnd.set('end');
			this._emit();
			return;
		}

		if (value < start) {
			this.start.set(value);
			this._emit();
			return;
		}

		this.end.set(value);
		this._activeEnd.set('start');
		this._preview.set(null);
		this._emit();
	}

	/**
	 * Set one end directly, as a typed field does.
	 *
	 * Deliberately does not re-order as it goes. Typing 2020 into the end of a range starting
	 * in 2026 passes through 2, 20 and 202 on the way, and dragging the start down to meet each
	 * of those leaves it stranded on a year nobody typed. The range is allowed to run backwards
	 * while it is being typed — it says so with {@link isBackwards} — and {@link normalise}
	 * puts it right when focus leaves.
	 */
	public setEnd(which: BrnRangeEnd, value: number | null): void {
		if (which === 'start') this.start.set(value);
		else this.end.set(value);

		this._emit();
	}

	/** True while the end sits before the start, which typing can do on the way to a real value. */
	public readonly isBackwards = computed(() => {
		const start = this.start();
		const end = this.end();
		return start !== null && end !== null && end < start;
	});

	/**
	 * Put a backwards range the right way round.
	 *
	 * Swapped rather than clamped: someone who types an end earlier than the start has
	 * described a range, just in the other order, and swapping gives them the one they meant.
	 */
	public normalise(): void {
		if (!this.isBackwards()) return;

		const start = this.start();
		this.start.set(this.end());
		this.end.set(start);
		this._emit();
	}

	public focusEnd(which: BrnRangeEnd): void {
		this._activeEnd.set(which);
	}

	public clear(): void {
		this.start.set(null);
		this.end.set(null);
		this._preview.set(null);
		this._activeEnd.set('start');
		this._emit();
	}

	private _emit(): void {
		this.changed.emit({ start: this.start(), end: this.end() });
	}
}
