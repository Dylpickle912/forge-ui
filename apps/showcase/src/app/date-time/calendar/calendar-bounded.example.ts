import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmCalendar } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Bounded to the next three months with weekends unselectable. The paging buttons disable
 * themselves at the ends of the range, so there is nowhere pointless to go.
 */
@Component({
	selector: 'app-calendar-bounded-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCalendar, DocsPreview],
	template: `
		<docs-preview layout="start">
			<div class="flex flex-col gap-2">
				<span class="text-xs tracking-[0.08em] uppercase text-forge-text-color-subtle">
					weekdays only, next 3 months
				</span>
				<hlm-calendar
					id="cal-bounded"
					[(value)]="booking"
					[min]="today"
					[max]="inThreeMonths"
					[dateDisabled]="isWeekend"
				/>
			</div>

			<div class="flex flex-col gap-2">
				<span class="text-xs tracking-[0.08em] uppercase text-forge-text-color-subtle">
					week starts Sunday
				</span>
				<hlm-calendar id="cal-sunday" [weekStartsOn]="0" [(value)]="other" />
			</div>
		</docs-preview>
	`,
})
export class CalendarBoundedExample {
	private readonly _gregorian = new BrnGregorianCalendar();

	protected readonly booking = signal<number | null>(null);
	protected readonly other = signal<number | null>(null);

	protected readonly today = this._gregorian.today();
	/** Three months out, asked of the calendar rather than worked out with Date maths. */
	protected readonly inThreeMonths = (() => {
		const parts = this._gregorian.toParts(this.today);
		return this._gregorian.fromParts({ ...parts, year: parts.year + (parts.period >= 9 ? 1 : 0), period: (parts.period + 3) % 12 });
	})();

	/** Sunday is 0 and Saturday is 6 in this calendar's week. */
	protected readonly isWeekend = (day: number): boolean => {
		const weekday = this._gregorian.dayOfWeek(day);
		return weekday === 0 || weekday === 6;
	};
}
