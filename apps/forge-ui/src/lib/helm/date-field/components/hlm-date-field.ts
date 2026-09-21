import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnDateField, BrnDateSegment } from '../../../brain/date-field/brn-date-field';
import { hlm } from '../../../helpers/hlm';

/**
 * Styled segmented date field: a date typed in place rather than paged to.
 *
 * Bind it with `[(value)]`, or with `formControlName` / `ngModel` — the headless layer is a
 * ControlValueAccessor.
 *
 * The digits are tabular so the field does not jog sideways as the numbers change, and the
 * separators come from the locale along with the order of the segments, so this renders as
 * `dd/mm/yyyy`, `mm/dd/yyyy` or `yyyy-mm-dd` without being told which.
 */
@Component({
	selector: 'hlm-date-field',
	exportAs: 'hlmDateField',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [BrnDateSegment],
	hostDirectives: [
		{
			directive: BrnDateField,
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
export class HlmDateField {
	protected readonly field = inject(BrnDateField, { self: true });

	public readonly userClass = input<ClassValue>('', { alias: 'class' });

	protected readonly computedClass = computed(() =>
		hlm(
			[
				'inline-flex min-w-0 flex-1 items-center gap-px px-2.5 py-0 text-sm',
				// The page's own font, but with tabular figures: proportional ones make the field
				// twitch sideways every time a 1 becomes a 0, which is unpleasant to spin
				// through, and that is the only thing a monospaced face was buying here.
				'tabular-nums text-forge-text-color-default',
				'data-[disabled]:cursor-not-allowed data-[disabled]:text-forge-text-color-disabled',
			].join(' '),
			this.userClass(),
		),
	);

	/**
	 * The focus ring goes on the segment, not the field: the field as a whole is already
	 * outlined by the input group it sits in, and what the user needs to see is which segment
	 * their next keystroke lands in.
	 */
	protected readonly segmentClass = computed(() =>
		hlm(
			'rounded-[3px] px-0.5 outline-none',
			'focus:bg-forge-primary focus:text-forge-primary-background-text',
			'data-[placeholder]:text-forge-text-color-subtle',
		),
	);
}
