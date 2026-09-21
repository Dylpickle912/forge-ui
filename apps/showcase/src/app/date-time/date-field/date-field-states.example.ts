import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmDateField, HlmInputGroup, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Granularity, hour cycle, locale order, bounds, and the disabled and read-only states. */
@Component({
	selector: 'app-date-field-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDateField, HlmInputGroup, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="df-12-label">12-hour, to the minute</label>
				<div hlmInputGroup>
					<hlm-date-field
						id="df-12"
						aria-labelledby="df-12-label"
						granularity="minute"
						[hourCycle]="12"
						[(value)]="meeting"
					/>
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="df-24-label">24-hour, to the second</label>
				<div hlmInputGroup>
					<hlm-date-field
						id="df-24"
						aria-labelledby="df-24-label"
						granularity="second"
						[hourCycle]="24"
						[(value)]="cutover"
					/>
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="df-gb-label">en-GB — day first</label>
				<div hlmInputGroup>
					<hlm-date-field id="df-gb" aria-labelledby="df-gb-label" locale="en-GB" [(value)]="gb" />
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="df-se-label">sv-SE — year first</label>
				<div hlmInputGroup>
					<hlm-date-field id="df-se" aria-labelledby="df-se-label" locale="sv-SE" [(value)]="se" />
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="df-bounded-label">Bounded to 2026</label>
				<div hlmInputGroup>
					<hlm-date-field
						id="df-bounded"
						aria-labelledby="df-bounded-label"
						[min]="startOf2026"
						[max]="endOf2026"
						[(value)]="bounded"
					/>
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="df-disabled-label" disabled>Locked</label>
				<div hlmInputGroup id="df-disabled-group">
					<hlm-date-field id="df-disabled" aria-labelledby="df-disabled-label" disabled [value]="gb()" />
				</div>
			</div>
		</docs-preview>
	`,
})
export class DateFieldStatesExample {
	protected readonly meeting = signal<Date | null>(new Date(2026, 8, 21, 16, 35));
	protected readonly cutover = signal<Date | null>(new Date(2026, 8, 21, 2, 5, 30));
	protected readonly gb = signal<Date | null>(new Date(2026, 8, 21));
	protected readonly se = signal<Date | null>(new Date(2026, 8, 21));
	protected readonly bounded = signal<Date | null>(null);

	protected readonly startOf2026 = new Date(2026, 0, 1);
	protected readonly endOf2026 = new Date(2026, 11, 31, 23, 59, 59);
}
