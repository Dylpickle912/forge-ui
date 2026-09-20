import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmDatePicker, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The whole control: trigger, popover and calendar, already wired together. */
@Component({
	selector: 'app-date-picker-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDatePicker, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="dp-starts">Starts on</label>
				<hlm-date-picker id="dp-starts" [(value)]="date" />
				<span class="font-mono text-xs text-pulsar-text-color-subtle">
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
