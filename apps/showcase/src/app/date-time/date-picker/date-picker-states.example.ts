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
				<label hlmLabel for="dp-booking">Weekdays, next 6 months</label>
				<hlm-date-picker
					id="dp-booking"
					[(value)]="booking"
					[min]="today"
					[max]="inSixMonths"
					[dateDisabled]="isWeekend"
					[displayFormat]="fullFormat"
					placeholder="Choose a day"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="dp-sm" size="sm">Small</label>
				<hlm-date-picker id="dp-sm" size="sm" [(value)]="other" />
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="dp-error" color="error">Required</label>
				<hlm-date-picker id="dp-error" [error]="true" placeholder="No date chosen" />
				<span class="text-xs text-pulsar-error-text">Pick a start date.</span>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="dp-disabled" disabled>Locked</label>
				<hlm-date-picker id="dp-disabled" disabled [value]="today" />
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
