import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmTimePicker } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Step, hour cycle, seconds, a bounded range with slots taken, and the disabled state. */
@Component({
	selector: 'app-time-picker-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTimePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="tp-24-label">24-hour, every 15 minutes</label>
				<hlm-time-picker
					id="tp-24"
					labelledBy="tp-24-label"
					[hourCycle]="24"
					[step]="15"
					[(value)]="quarter"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="tp-sec-label">To the second</label>
				<hlm-time-picker
					id="tp-sec"
					labelledBy="tp-sec-label"
					granularity="second"
					[hourCycle]="24"
					[(value)]="precise"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="tp-slots-label">Office hours, lunch taken</label>
				<hlm-time-picker
					id="tp-slots"
					labelledBy="tp-slots-label"
					[min]="nine"
					[max]="fivePm"
					[step]="60"
					[timeDisabled]="isLunch"
					[(value)]="slot"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="tp-disabled-label" disabled>Locked</label>
				<hlm-time-picker id="tp-disabled" labelledBy="tp-disabled-label" disabled [value]="nine" />
			</div>
		</docs-preview>
	`,
})
export class TimePickerStatesExample {
	protected readonly quarter = signal<number | null>(14 * 3600 + 45 * 60);
	protected readonly precise = signal<number | null>(2 * 3600 + 5 * 60 + 30);
	protected readonly slot = signal<number | null>(null);

	protected readonly nine = 9 * 3600;
	protected readonly fivePm = 17 * 3600;

	/** The hour nobody is available, offered but greyed out rather than quietly missing. */
	protected readonly isLunch = (time: number): boolean => time >= 13 * 3600 && time < 14 * 3600;
}
