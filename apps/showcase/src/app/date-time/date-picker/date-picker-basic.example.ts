import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmDatePicker, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Type it or pick it. The arrows move between segments and change the one you are on, digits
 * go straight in, and the calendar button opens the same value in a month grid.
 */
@Component({
	selector: 'app-date-picker-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDatePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel id="dp-starts-label">Starts on</label>
				<hlm-date-picker id="dp-starts" labelledBy="dp-starts-label" [(value)]="date" />
				<span class="font-mono text-xs text-forge-text-color-subtle">
					value = {{ date() ? iso(date()!) : 'null' }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class DatePickerBasicExample {
	private readonly _gregorian = new BrnGregorianCalendar();

	protected readonly date = signal<number | null>(null);

	protected iso(day: number): string {
		const parts = this._gregorian.toParts(day);
		const pad = (n: number) => String(n).padStart(2, '0');
		return `${parts.year}-${pad(parts.period + 1)}-${pad(parts.day)}`;
	}
}
