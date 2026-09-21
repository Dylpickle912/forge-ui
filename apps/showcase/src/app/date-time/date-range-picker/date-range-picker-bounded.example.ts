import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmDateRangePicker, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Bounded to this quarter with weekends refused, and the disabled state. */
@Component({
	selector: 'app-date-range-picker-bounded-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDateRangePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="drp-bounded-label">Weekdays, next 90 days</label>
				<hlm-date-range-picker
					id="drp-bounded"
					[min]="today"
					[max]="today + 90"
					[valueDisabled]="isWeekend"
					[(start)]="start"
					[(end)]="end"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="drp-disabled-label" disabled>Locked</label>
				<hlm-date-range-picker id="drp-disabled" disabled [start]="today" [end]="today + 4" />
			</div>
		</docs-preview>
	`,
})
export class DateRangePickerBoundedExample {
	private readonly _gregorian = new BrnGregorianCalendar();

	protected readonly today = this._gregorian.today();
	protected readonly start = signal<number | null>(null);
	protected readonly end = signal<number | null>(null);

	protected readonly isWeekend = (day: number): boolean => [0, 6].includes(this._gregorian.dayOfWeek(day));
}
