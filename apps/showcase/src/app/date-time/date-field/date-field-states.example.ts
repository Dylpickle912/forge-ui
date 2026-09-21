import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, BrnInstant, HlmDateField, HlmInputGroup, HlmLabel } from '@forge-ui';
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
	private readonly _gregorian = new BrnGregorianCalendar();
	private readonly _sept21 = this._gregorian.fromParts({ year: 2026, period: 8, day: 21 });

	/** With time, the value is a day and the seconds into it, rather than only a day. */
	protected readonly meeting = signal<BrnInstant | null>({ day: this._sept21, time: 16 * 3600 + 35 * 60 });
	protected readonly cutover = signal<BrnInstant | null>({ day: this._sept21, time: 2 * 3600 + 5 * 60 + 30 });
	protected readonly gb = signal<number | null>(this._sept21);
	protected readonly se = signal<number | null>(this._sept21);
	protected readonly bounded = signal<number | null>(null);

	protected readonly startOf2026 = this._gregorian.fromParts({ year: 2026, period: 0, day: 1 });
	protected readonly endOf2026 = this._gregorian.fromParts({ year: 2026, period: 11, day: 31 });
}
