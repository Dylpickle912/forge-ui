import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmDateField, HlmInputGroup, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Click a segment, or tab in and use the arrows. Type 9 in the month and it fills and moves
 * on by itself, because no second digit could make a valid month.
 */
@Component({
	selector: 'app-date-field-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmDateField, HlmInputGroup, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[16rem] flex-col gap-1.5">
				<label hlmLabel id="df-basic-label">Starts on</label>

				<div hlmInputGroup id="df-basic-group">
					<hlm-date-field id="df-basic" aria-labelledby="df-basic-label" [(value)]="date" />
				</div>

				<span class="font-mono text-xs text-forge-text-color-subtle">value = {{ stamp(date()) }}</span>
			</div>
		</docs-preview>
	`,
})
export class DateFieldBasicExample {
	protected readonly date = signal<Date | null>(new Date(2026, 8, 21));

	protected stamp(date: Date | null): string {
		if (!date) return 'null';

		const pad = (n: number) => String(n).padStart(2, '0');
		return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
	}
}
