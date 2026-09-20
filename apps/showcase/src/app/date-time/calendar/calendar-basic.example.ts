import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmCalendar } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Tab to the grid, then use the arrows — PageUp and PageDown move a month at a time. */
@Component({
	selector: 'app-calendar-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCalendar, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<hlm-calendar id="cal-basic" [(value)]="date" />
				<span class="font-mono text-xs text-pulsar-text-color-subtle">
					value = {{ date() ? formatted() : 'null' }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class CalendarBasicExample {
	protected readonly date = signal<Date | null>(new Date());

	protected formatted(): string {
		const d = this.date();
		if (!d) return 'null';
		return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
	}
}
