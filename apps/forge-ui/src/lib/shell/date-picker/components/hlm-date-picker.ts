import { ChangeDetectionStrategy, Component, computed, inject, input, viewChild } from '@angular/core';
import { type ClassValue } from 'clsx';
import { CorDatePicker } from '../../../core/date-picker/cor-date-picker';
import { COR_FORM_FIELD_STATE } from '../../../core/form-field/cor-form-field-state';
import { CorPopover } from '../../../core/popover/cor-popover';
import { CorPopoverContent } from '../../../core/popover/cor-popover-content';
import { CorPopoverTrigger } from '../../../core/popover/cor-popover-trigger';
import { HlmCalendar } from '../../calendar/components/hlm-calendar';
import { selectTriggerVariants, type SelectTriggerVariants } from '../../select/directives/hlm-select';
import { hlm } from '../../../helpers/hlm';

/**
 * An input-shaped trigger that opens a calendar in a popover.
 *
 * Assembled rather than left to the consumer: a date picker is always the same three pieces
 * wired the same way, and making everyone re-wire a popover, a trigger and a calendar invites
 * each use to get the ARIA slightly different. The pieces stay exported, so an unusual layout
 * can still compose them by hand.
 *
 * The trigger borrows the Select trigger's variants, so a date field and a select sitting in
 * the same form are the same height and share one focus treatment.
 */
@Component({
	selector: 'hlm-date-picker',
	exportAs: 'hlmDatePicker',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [CorPopover, CorPopoverContent, CorPopoverTrigger, HlmCalendar],
	hostDirectives: [
		{
			directive: CorDatePicker,
			inputs: ['value', 'min', 'max', 'weekStartsOn', 'locale', 'dateDisabled', 'displayFormat', 'disabled'],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'hostClass()',
	},
	template: `
		<cor-popover #popover side="bottom" align="start" [sideOffset]="6">
			<div
				*corPopoverContent
				class="overflow-hidden rounded-pulsar-default bg-pulsar-popover-background-color shadow-md outline outline-pulsar-border-color-default"
			>
				<hlm-calendar
					[value]="picker.value()"
					[min]="picker.min()"
					[max]="picker.max()"
					[weekStartsOn]="picker.weekStartsOn()"
					[locale]="picker.locale()"
					[dateDisabled]="picker.dateDisabled()"
					class="border-0"
					(changed)="onPicked($event, popover)"
				/>
			</div>
		</cor-popover>

		<button
			type="button"
			[class]="triggerClass()"
			[disabled]="picker.disabled()"
			[attr.aria-label]="ariaLabel()"
			[corPopoverTriggerFor]="popover"
		>
			<span [class]="picker.label() ? '' : 'text-pulsar-text-color-subtle'">
				{{ picker.label() ?? placeholder() }}
			</span>
			<span aria-hidden="true" class="text-pulsar-text-color-subtle">▾</span>
		</button>
	`,
})
export class HlmDatePicker {
	protected readonly picker = inject(CorDatePicker, { self: true });
	private readonly _field = inject(COR_FORM_FIELD_STATE, { optional: true });
	private readonly _calendar = viewChild(HlmCalendar);

	public readonly placeholder = input('Pick a date');
	public readonly size = input<SelectTriggerVariants['size']>('default');
	public readonly error = input<SelectTriggerVariants['error']>(false);

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	/** Names the control and reads out the current value, which the caret glyph cannot. */
	protected readonly ariaLabel = computed(() => {
		const label = this.picker.label();
		return label ? `${this.placeholder()}: ${label}` : this.placeholder();
	});

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly hostClass = computed(() => hlm('inline-block', this.userClass()));

	protected readonly triggerClass = computed(() =>
		hlm(selectTriggerVariants({ size: this.size(), error: this.invalid() }), 'min-w-[12rem]'),
	);

	/** Choosing a day is the whole interaction, so the overlay closes with it. */
	protected onPicked(date: Date | null, popover: CorPopover): void {
		this.picker.select(date);
		popover.close();
	}
}
