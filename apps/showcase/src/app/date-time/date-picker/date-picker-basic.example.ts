import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmDatePicker, HlmLabel } from '@forge-ui';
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
	protected readonly date = signal<Date | null>(null);

	protected iso(d: Date): string {
		return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
	}
}
