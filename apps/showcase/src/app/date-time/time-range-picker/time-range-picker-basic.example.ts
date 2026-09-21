import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmTimeRangePicker } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Pick a start and the list moves on to the end, showing how long each option makes the range
 * — "2 hr" is what you are choosing; the clock time is the arithmetic.
 */
@Component({
	selector: 'app-time-range-picker-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTimeRangePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="trp-label">Session</label>
				<hlm-time-range-picker id="trp-basic" [(start)]="start" [(end)]="end" />
				<span class="font-mono text-xs text-forge-text-color-subtle" id="trp-readout">
					{{ readout() }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class TimeRangePickerBasicExample {
	protected readonly start = signal<number | null>(19 * 3600);
	protected readonly end = signal<number | null>(23 * 3600);

	protected readout(): string {
		const start = this.start();
		const end = this.end();
		if (start === null) return 'nothing chosen';
		if (end === null) return `from ${start}s — pick an end`;

		return `${start}s → ${end}s · ${(end - start) / 3600} hours`;
	}
}
