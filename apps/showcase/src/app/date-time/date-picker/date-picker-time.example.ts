import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmDatePicker, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * With time. `granularity` decides how far down the field goes and `hourCycle` which clock it
 * uses — picking a day in the calendar keeps whatever time is already set.
 */
@Component({
	selector: 'app-date-picker-time-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDatePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="dp-meeting-label">Meeting (12-hour)</label>
				<hlm-date-picker
					id="dp-meeting"
					labelledBy="dp-meeting-label"
					granularity="minute"
					[hourCycle]="12"
					[(value)]="meeting"
				/>
				<span class="font-mono text-xs text-forge-text-color-subtle">{{ stamp(meeting()) }}</span>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="dp-window-label">Cutover (24-hour, to the second)</label>
				<hlm-date-picker
					id="dp-window"
					labelledBy="dp-window-label"
					granularity="second"
					[hourCycle]="24"
					[(value)]="cutover"
				/>
				<span class="font-mono text-xs text-forge-text-color-subtle">{{ stamp(cutover()) }}</span>
			</div>
		</docs-preview>
	`,
})
export class DatePickerTimeExample {
	protected readonly meeting = signal<Date | null>(new Date(2026, 8, 21, 16, 35));
	protected readonly cutover = signal<Date | null>(null);

	protected stamp(date: Date | null): string {
		if (!date) return 'null';

		const pad = (n: number) => String(n).padStart(2, '0');
		return (
			`${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
			`${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
		);
	}
}
