import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmDatePicker, HlmLabel } from '@forge-ui';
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
					[displayFormat]="fullFormat"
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
	protected readonly booking = signal<Date | null>(null);
	protected readonly other = signal<Date | null>(null);

	protected readonly today = new Date();
	protected readonly inSixMonths = new Date(
		this.today.getFullYear(),
		this.today.getMonth() + 6,
		this.today.getDate(),
	);

	protected readonly fullFormat: Intl.DateTimeFormatOptions = {
		weekday: 'short',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	};

	protected readonly isWeekend = (date: Date): boolean => date.getDay() === 0 || date.getDay() === 6;
}
