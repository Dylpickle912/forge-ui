import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmTimePicker } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Type it or pick it. The arrows move between segments and change the one you are on, digits
 * go straight in, and the clock button offers the times most people mean.
 */
@Component({
	selector: 'app-time-picker-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTimePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="tp-starts-label">Starts at</label>
				<hlm-time-picker id="tp-starts" labelledBy="tp-starts-label" [(value)]="time" />
				<span class="font-mono text-xs text-forge-text-color-subtle">
					seconds = {{ time() ?? 'null' }} · {{ clock() }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class TimePickerBasicExample {
	/** Seconds into the day: 09:30 is nine and a half hours of them. */
	protected readonly time = signal<number | null>(9 * 3600 + 30 * 60);

	protected clock(): string {
		const value = this.time();
		if (value === null) return 'null';

		const pad = (n: number) => String(n).padStart(2, '0');
		return `${pad(Math.floor(value / 3600))}:${pad(Math.floor(value / 60) % 60)}`;
	}
}
