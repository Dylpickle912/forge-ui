import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmDateRangePicker, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Pick a start, then an end — the calendar shades the span as you move over it. Or type both
 * ends; the fields bound each other, so the range cannot end up back to front.
 */
@Component({
	selector: 'app-date-range-picker-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDateRangePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="drp-label">Campaign arc</label>
				<hlm-date-range-picker id="drp-basic" [(start)]="start" [(end)]="end" />
				<span class="font-mono text-xs text-forge-text-color-subtle" id="drp-readout">
					{{ readout() }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class DateRangePickerBasicExample {
	private readonly _gregorian = new BrnGregorianCalendar();

	protected readonly start = signal<number | null>(this._gregorian.today());
	protected readonly end = signal<number | null>(this._gregorian.today() + 9);

	protected readout(): string {
		const start = this.start();
		const end = this.end();
		if (start === null) return 'nothing chosen';
		if (end === null) return `from ${this._gregorian.formatDate(start)} — pick an end`;

		return `${this._gregorian.formatDate(start)} → ${this._gregorian.formatDate(end)} · ${end - start + 1} days`;
	}
}
