import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmTimeRangePicker } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** A 24-hour clock in quarter hours, office hours only, and the disabled state. */
@Component({
	selector: 'app-time-range-picker-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTimeRangePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="trp-24-label">24-hour, quarter hours</label>
				<hlm-time-range-picker
					id="trp-24"
					[hourCycle]="24"
					[step]="15"
					[(start)]="start"
					[(end)]="end"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="trp-office-label">Office hours only</label>
				<hlm-time-range-picker id="trp-office" [min]="nine" [max]="fivePm" [step]="60" />
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="trp-disabled-label" disabled>Locked</label>
				<hlm-time-range-picker id="trp-disabled" disabled [start]="nine" [end]="fivePm" />
			</div>
		</docs-preview>
	`,
})
export class TimeRangePickerStatesExample {
	protected readonly nine = 9 * 3600;
	protected readonly fivePm = 17 * 3600;

	protected readonly start = signal<number | null>(14 * 3600);
	protected readonly end = signal<number | null>(15 * 3600 + 30 * 60);
}
