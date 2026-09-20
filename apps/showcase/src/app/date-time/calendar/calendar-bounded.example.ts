import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmCalendar } from '@forge-ui';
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
				<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">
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
				<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">
					week starts Sunday
				</span>
				<hlm-calendar id="cal-sunday" [weekStartsOn]="0" [(value)]="other" />
			</div>
		</docs-preview>
	`,
})
export class CalendarBoundedExample {
	protected readonly booking = signal<Date | null>(null);
	protected readonly other = signal<Date | null>(null);

	protected readonly today = new Date();
	protected readonly inThreeMonths = new Date(
		this.today.getFullYear(),
		this.today.getMonth() + 3,
		this.today.getDate(),
	);

	protected readonly isWeekend = (date: Date): boolean => date.getDay() === 0 || date.getDay() === 6;
}
