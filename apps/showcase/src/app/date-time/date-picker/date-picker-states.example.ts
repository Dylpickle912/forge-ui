import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmDatePicker, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Bounds with weekends out, a fuller display format, and the sizes and states. */
@Component({
	selector: 'app-date-picker-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDatePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="dp-booking-label">Weekdays, next 6 months</label>
				<hlm-date-picker
					id="dp-booking"
					[(value)]="booking"
					[min]="today"
					[max]="inSixMonths"
					[dateDisabled]="isWeekend"
					labelledBy="dp-booking-label"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="dp-sm-label" size="sm">Small</label>
				<hlm-date-picker id="dp-sm" labelledBy="dp-sm-label" size="sm" [(value)]="other" />
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="dp-error-label" color="error">Required</label>
				<hlm-date-picker id="dp-error" labelledBy="dp-error-label" [error]="true" />
				<span class="text-xs text-forge-error-text">Pick a start date.</span>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="dp-disabled-label" disabled>Locked</label>
				<hlm-date-picker id="dp-disabled" labelledBy="dp-disabled-label" disabled [value]="today" />
			</div>
		</docs-preview>
	`,
})
export class DatePickerStatesExample {
	private readonly _gregorian = new BrnGregorianCalendar();

	protected readonly booking = signal<number | null>(null);
	protected readonly other = signal<number | null>(null);

	protected readonly today = this._gregorian.today();
	protected readonly inSixMonths = (() => {
		const parts = this._gregorian.toParts(this.today);
		return this._gregorian.fromParts({
			...parts,
			year: parts.year + (parts.period >= 6 ? 1 : 0),
			period: (parts.period + 6) % 12,
		});
	})();

	protected readonly isWeekend = (day: number): boolean => {
		const weekday = this._gregorian.dayOfWeek(day);
		return weekday === 0 || weekday === 6;
	};
}
