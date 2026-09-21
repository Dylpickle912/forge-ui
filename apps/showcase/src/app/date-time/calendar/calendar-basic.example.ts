import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmCalendar } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Tab to the grid, then use the arrows — PageUp and PageDown move a month at a time. */
@Component({
	selector: 'app-calendar-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCalendar, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<hlm-calendar id="cal-basic" [(value)]="day" />
				<span class="font-mono text-xs text-forge-text-color-subtle">
					day = {{ day() ?? 'null' }} · {{ formatted() }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class CalendarBasicExample {
	private readonly _gregorian = new BrnGregorianCalendar();

	/** A day number, not a Date: an integer count of days from the calendar's day zero. */
	protected readonly day = signal<number | null>(this._gregorian.today());

	protected formatted(): string {
		const day = this.day();
		return day === null ? 'null' : this._gregorian.formatDate(day);
	}
}
