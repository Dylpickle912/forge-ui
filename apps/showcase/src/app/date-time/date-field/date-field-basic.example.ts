import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmDateField, HlmInputGroup, HlmLabel } from '@forge-ui';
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
	private readonly _gregorian = new BrnGregorianCalendar();

	/** A day number. September 21st 2026, as this calendar counts days. */
	protected readonly date = signal<number | null>(this._gregorian.fromParts({ year: 2026, period: 8, day: 21 }));

	protected stamp(day: number | null): string {
		return day === null ? 'null' : `${day} · ${this._gregorian.formatDate(day)}`;
	}
}
