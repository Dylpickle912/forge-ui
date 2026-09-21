import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmCalendar, HlmDateField, HlmDatePicker, HlmDateRangePicker, HlmInputGroup, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';
import { HarptosCalendar } from '../../shared/harptos-calendar';

/**
 * The same three elements, in a calendar `Date` cannot express and `Intl` has never heard of.
 *
 * Nothing here is a special case in the library: the grid is ten columns because a tenday is
 * ten days long, the festival days sit between the months because that is where the system
 * puts them, and the field reads "15 Mirtul, 1492 DR" because that is the shape the system
 * asks for.
 */
@Component({
	selector: 'app-calendar-systems-harptos-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCalendar, HlmDateField, HlmDatePicker, HlmDateRangePicker, HlmInputGroup, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="start">
			<div class="flex flex-col gap-2">
				<span class="text-xs tracking-[0.08em] uppercase text-forge-text-color-subtle">
					tendays, with the festival days between the months
				</span>
				<hlm-calendar id="cal-harptos" [calendarSystem]="harptos" [weekStartsOn]="0" [(value)]="day" />
			</div>

			<div class="flex w-full max-w-[18rem] flex-col gap-4">
				<div class="flex flex-col gap-1.5">
					<label hlmLabel id="hf-label">Typed, in Dalereckoning</label>
					<div hlmInputGroup>
						<hlm-date-field
							id="df-harptos"
							aria-labelledby="hf-label"
							[calendarSystem]="harptos"
							[(value)]="day"
						/>
					</div>
				</div>

				<div class="flex flex-col gap-1.5">
					<label hlmLabel id="hp-label">Picked</label>
					<hlm-date-picker
						id="dp-harptos"
						labelledBy="hp-label"
						[calendarSystem]="harptos"
						[(value)]="day"
					/>
				</div>

				<div class="flex flex-col gap-1.5">
					<label hlmLabel id="hr-label">A span, festivals and all</label>
					<hlm-date-range-picker
						id="drp-harptos"
						[calendarSystem]="harptos"
						[weekStartsOn]="0"
						[(start)]="spanStart"
						[(end)]="spanEnd"
					/>
				</div>

				<span class="font-mono text-xs text-forge-text-color-subtle" id="harptos-readout">
					day = {{ day() ?? 'null' }} · {{ formatted() }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class CalendarSystemsHarptosExample {
	protected readonly harptos = new HarptosCalendar();

	/**
	 * One day number, shared by all three. The number is the same kind of thing it is in a
	 * Gregorian calendar — only the epoch it counts from differs.
	 */
	protected readonly day = signal<number | null>(this.harptos.today());

	/** 25 Hammer to 5 Alturiak — a span with Midwinter in the middle of it. */
	protected readonly spanStart = signal<number | null>(this.harptos.fromParts({ year: 1492, period: 0, day: 25 }));
	protected readonly spanEnd = signal<number | null>(this.harptos.fromParts({ year: 1492, period: 2, day: 5 }));

	protected formatted(): string {
		const day = this.day();
		return day === null ? 'null' : this.harptos.formatDate(day);
	}
}
