import {
	afterNextRender,
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	Injector,
	input,
	viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { type ClassValue } from 'clsx';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnPopover } from '../../../brain/popover/brn-popover';
import { BrnPopoverContent } from '../../../brain/popover/brn-popover-content';
import { BrnPopoverTrigger } from '../../../brain/popover/brn-popover-trigger';
import { BrnTimePicker } from '../../../brain/time-picker/brn-time-picker';
import type { BrnTimeOfDay } from '../../../brain/time-field/brn-time-field';
import { HlmInputGroup, HlmInputGroupButton } from '../../input-group/directives/hlm-input-group';
import { HlmTimeField } from '../../time-field/components/hlm-time-field';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/**
 * A time you can type or pick: a segmented field with a clock button welded to the end of it,
 * opening a list of the times worth offering.
 *
 * Both halves matter. Most times people enter are on the hour or the half hour, and picking
 * one beats typing four digits; but the moment a time is not on the list — 16:37 — a
 * list-only control has nothing to offer. The list is a shortcut, not the only way in.
 */
@Component({
	selector: 'hlm-time-picker',
	exportAs: 'hlmTimePicker',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [BrnPopover, BrnPopoverContent, BrnPopoverTrigger, HlmInputGroup, HlmInputGroupButton, HlmTimeField],
	hostDirectives: [
		{
			directive: BrnTimePicker,
			inputs: [
				'value',
				'min',
				'max',
				'locale',
				'calendarSystem',
				'granularity',
				'hourCycle',
				'step',
				'timeDisabled',
				'disabled',
			],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'hostClass()',
	},
	template: `
		<brn-popover #popover side="bottom" align="start" [sideOffset]="6">
			<div
				*brnPopoverContent
				role="listbox"
				[attr.aria-label]="listLabel()"
				class="max-h-64 w-[var(--hlm-time-picker-width,12rem)] overflow-y-auto rounded-forge-default bg-forge-popover-background-color p-1 shadow-md outline outline-forge-border-color-default"
			>
				@for (option of picker.options(); track option.value) {
					<button
						type="button"
						role="option"
						[attr.data-time]="option.value"
						[attr.aria-selected]="picker.isSelected(option.value)"
						[disabled]="option.disabled"
						[class]="optionClass(picker.isSelected(option.value))"
						(click)="onPicked(option.value, popover)"
					>
						{{ option.label }}
					</button>
				} @empty {
					<p class="m-0 px-2 py-1.5 text-sm text-forge-text-color-subtle">No times in range.</p>
				}
			</div>
		</brn-popover>

		<div hlmInputGroup #group [size]="size()" [error]="invalid()">
			<hlm-time-field
				[value]="picker.value()"
				[min]="picker.min()"
				[max]="picker.max()"
				[locale]="picker.locale()"
				[calendarSystem]="picker.calendarSystem()"
				[granularity]="picker.granularity()"
				[hourCycle]="picker.hourCycle()"
				[disabled]="picker.disabled()"
				[attr.aria-label]="labelledBy() ? null : label()"
				[attr.aria-labelledby]="labelledBy() ?? null"
				(changed)="picker.setValue($event)"
			/>

			<button
				hlmInputGroupButton
				type="button"
				[disabled]="picker.disabled()"
				[attr.aria-label]="openLabel()"
				[brnPopoverTriggerFor]="popover"
				[brnPopoverAttachTo]="group"
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					stroke-width="1.3"
					class="size-4"
				>
					<circle cx="8" cy="8" r="6" />
					<path d="M8 4.5V8l2.5 1.5" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</button>
		</div>
	`,
})
export class HlmTimePicker {
	protected readonly picker = inject(BrnTimePicker, { self: true });
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });
	private readonly _injector = inject(Injector);
	private readonly _document = inject(DOCUMENT);
	private readonly _popover = viewChild.required(BrnPopover);

	/** The field's accessible name. The segments name themselves; this names the group. */
	public readonly label = input('Time');
	/** The id of a visible label to be named by instead. See Date Picker for why. */
	public readonly labelledBy = input<string | undefined>(undefined);
	public readonly openLabel = input('Choose a time');
	public readonly size = input<'sm' | 'default' | 'lg'>('default');
	public readonly error = input(false);

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));
	protected readonly listLabel = computed(() => this.label());

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly hostClass = computed(() => hlm('inline-block min-w-[10rem]', this.userClass()));

	protected optionClass(selected: boolean): string {
		return hlm(
			'flex w-full cursor-pointer items-center rounded-forge-default px-2 py-1.5 text-start text-sm tabular-nums',
			'text-forge-text-color-default hover:bg-forge-core-inverse/5',
			'disabled:pointer-events-none disabled:opacity-40',
			FOCUS_OUTLINE,
			'focus-visible:outline-offset-[-2px]',
			selected ? 'bg-forge-primary text-forge-primary-background-text hover:bg-forge-primary' : '',
		);
	}

	protected onPicked(time: BrnTimeOfDay, popover: BrnPopover): void {
		this.picker.select(time);
		popover.close();
	}

	constructor() {
		// Open the list on the time already chosen rather than at midnight. A list of forty-eight
		// entries that always starts at the top makes the current value the hardest one to find.
		effect(() => {
			if (this._popover().stateComputed() !== 'open') return;

			// The list is rendered into the overlay, not into this component's own view, so it
			// is found in the document once the render has happened.
			afterNextRender(() => this._scrollToSelected(), { injector: this._injector });
		});
	}

	private _scrollToSelected(): void {
		const selected = this._document.querySelector<HTMLElement>(
			'.cdk-overlay-pane [role="listbox"] [aria-selected="true"]',
		);
		selected?.scrollIntoView({ block: 'center' });
	}
}
