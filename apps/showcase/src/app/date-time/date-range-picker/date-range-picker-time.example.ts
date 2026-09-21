import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, BrnInstant, HlmDateRangePicker, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * With time on both ends, a range can run from an evening into the small hours of the next
 * day — which a date-only range cannot say at all. Picking a day in the calendar keeps
 * whatever time that end already carried.
 */
@Component({
	selector: 'app-date-range-picker-time-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDateRangePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="drp-time-label">Session, into the small hours</label>
				<hlm-date-range-picker
					id="drp-time"
					granularity="minute"
					[hourCycle]="24"
					[(start)]="start"
					[(end)]="end"
				/>
				<span class="font-mono text-xs text-forge-text-color-subtle" id="drp-time-readout">
					{{ readout() }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class DateRangePickerTimeExample {
	private readonly _gregorian = new BrnGregorianCalendar();
	private readonly _day = this._gregorian.fromParts({ year: 2026, period: 8, day: 21 });

	/** 21 September 19:30 through to 02:00 the next morning. */
	protected readonly start = signal<BrnInstant | null>({ day: this._day, time: 19 * 3600 + 30 * 60 });
	protected readonly end = signal<BrnInstant | null>({ day: this._day + 1, time: 2 * 3600 });

	protected readout(): string {
		const start = this.start();
		const end = this.end();
		if (!start || !end) return 'incomplete';

		const hours = (end.day - start.day) * 24 + (end.time - start.time) / 3600;
		return `${this._stamp(start)} → ${this._stamp(end)} · ${hours} hours`;
	}

	private _stamp(value: BrnInstant): string {
		const pad = (n: number) => String(n).padStart(2, '0');
		const hours = Math.floor(value.time / 3600);
		const minutes = Math.floor(value.time / 60) % 60;

		return `${this._gregorian.formatDate(value.day)} ${pad(hours)}:${pad(minutes)}`;
	}
}
