import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, BrnInstant, HlmDatePicker, HlmLabel } from '@forge-ui';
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
	private readonly _gregorian = new BrnGregorianCalendar();

	protected readonly meeting = signal<BrnInstant | null>({
		day: this._gregorian.fromParts({ year: 2026, period: 8, day: 21 }),
		time: 16 * 3600 + 35 * 60,
	});
	protected readonly cutover = signal<BrnInstant | null>(null);

	protected stamp(value: BrnInstant | null): string {
		if (!value) return 'null';

		const parts = this._gregorian.toParts(value.day);
		const pad = (n: number) => String(n).padStart(2, '0');
		const hours = Math.floor(value.time / 3600);
		const minutes = Math.floor(value.time / 60) % 60;

		return (
			`${parts.year}-${pad(parts.period + 1)}-${pad(parts.day)} ` +
			`${pad(hours)}:${pad(minutes)}:${pad(value.time % 60)}`
		);
	}
}
