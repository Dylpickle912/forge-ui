import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnDateSegment } from '../../../brain/date-field/brn-date-field';
import { BrnTimeField } from '../../../brain/time-field/brn-time-field';
import { hlm } from '../../../helpers/hlm';

/**
 * Styled segmented time field.
 *
 * The same control as the date field over different segments, down to the shared segment
 * directive — so the typing, spinning and focus rules cannot drift apart between the two.
 *
 * Bind it with `[(value)]`, or with `formControlName` / `ngModel` — the headless layer is a
 * ControlValueAccessor. The value is seconds into the day.
 */
@Component({
	selector: 'hlm-time-field',
	exportAs: 'hlmTimeField',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [BrnDateSegment],
	hostDirectives: [
		{
			directive: BrnTimeField,
			inputs: ['value', 'min', 'max', 'locale', 'calendarSystem', 'granularity', 'hourCycle', 'disabled', 'readonly'],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
	template: `
		@for (part of field.parts(); track $index) {
			@if (part.kind === 'segment') {
				<span [brnDateSegment]="part.type" [class]="segmentClass()">{{ field.text(part.type) }}</span>
			} @else {
				<span aria-hidden="true" class="text-forge-text-color-subtle">{{ part.text }}</span>
			}
		}
	`,
})
export class HlmTimeField {
	protected readonly field = inject(BrnTimeField, { self: true });

	public readonly userClass = input<ClassValue>('', { alias: 'class' });

	protected readonly computedClass = computed(() =>
		hlm(
			[
				'inline-flex min-w-0 flex-1 items-center gap-px px-2.5 py-0 text-sm',
				// Tabular figures, so the field does not twitch sideways as the numbers change.
				'tabular-nums text-forge-text-color-default',
				'data-[disabled]:cursor-not-allowed data-[disabled]:text-forge-text-color-disabled',
			].join(' '),
			this.userClass(),
		),
	);

	protected readonly segmentClass = computed(() =>
		hlm(
			'rounded-[3px] px-0.5 outline-none',
			'focus:bg-forge-primary focus:text-forge-primary-background-text',
			'data-[placeholder]:text-forge-text-color-subtle',
		),
	);
}
