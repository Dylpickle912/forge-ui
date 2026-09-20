import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, viewChild } from '@angular/core';
import { type ClassValue } from 'clsx';
import { CorCalendar } from '../../../core/calendar/cor-calendar';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/**
 * Styled calendar. Bind it with `[(value)]`, or with `formControlName` / `ngModel` — the
 * headless layer is a ControlValueAccessor.
 *
 * The grid is one tab stop: only the focused day is tabbable, and the arrow keys move between
 * days from there. After an arrow press the newly focused day is focused in the DOM too, so
 * the browser scrolls it into view and a screen reader announces it.
 */
@Component({
	selector: 'hlm-calendar',
	exportAs: 'hlmCalendar',
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [
		{
			directive: CorCalendar,
			inputs: ['value', 'min', 'max', 'weekStartsOn', 'locale', 'dateDisabled', 'disabled'],
			outputs: ['valueChange', 'changed', 'monthChanged'],
		},
	],
	host: {
		'[class]': 'computedClass()',
		'(keydown)': 'onKeydown($event)',
		'(focusout)': 'calendar.markTouched()',
	},
	template: `
		<div class="flex items-center justify-between gap-2 px-1 pb-2">
			<button
				type="button"
				[class]="navClass()"
				[disabled]="!calendar.canGoToMonth(-1)"
				[attr.aria-label]="'Previous month'"
				(click)="calendar.goToMonth(-1)"
			>
				<span aria-hidden="true">‹</span>
			</button>

			<!-- aria-live so paging with the buttons is announced; the grid's own label repeats
			     it for anyone arrowing across a month boundary. -->
			<div class="text-sm font-medium text-pulsar-text-color-strong" aria-live="polite">
				{{ calendar.monthLabel() }}
			</div>

			<button
				type="button"
				[class]="navClass()"
				[disabled]="!calendar.canGoToMonth(1)"
				[attr.aria-label]="'Next month'"
				(click)="calendar.goToMonth(1)"
			>
				<span aria-hidden="true">›</span>
			</button>
		</div>

		<table class="border-collapse" role="grid" [attr.aria-label]="calendar.monthLabel()">
			<thead>
				<tr>
					@for (day of calendar.weekdays(); track $index) {
						<th
							scope="col"
							class="size-8 text-center text-xs font-normal text-pulsar-text-color-subtle"
							[attr.abbr]="day"
						>
							{{ day }}
						</th>
					}
				</tr>
			</thead>
			<tbody #grid>
				@for (week of calendar.weeks(); track $index) {
					<tr>
						@for (day of week; track day.date.getTime()) {
							<td class="p-0">
								<button
									type="button"
									[class]="dayClass(day.inMonth, calendar.isSelected(day.date), day.isToday)"
									[attr.data-date]="stamp(day.date)"
									[attr.tabindex]="isFocused(day.date) ? 0 : -1"
									[attr.aria-selected]="calendar.isSelected(day.date)"
									[attr.aria-current]="day.isToday ? 'date' : null"
									[disabled]="calendar.isDisabled(day.date)"
									(click)="calendar.select(day.date)"
								>
									{{ day.date.getDate() }}
								</button>
							</td>
						}
					</tr>
				}
			</tbody>
		</table>
	`,
})
export class HlmCalendar {
	protected readonly calendar = inject(CorCalendar, { self: true });
	private readonly _grid = viewChild<ElementRef<HTMLElement>>('grid');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'inline-block rounded-pulsar-default border border-pulsar-border-color-subtle bg-pulsar-background-color-default p-3',
			this.userClass(),
		),
	);

	protected readonly navClass = computed(() =>
		hlm(
			'inline-flex size-7 cursor-pointer items-center justify-center rounded-pulsar-default border border-pulsar-border-color-default text-pulsar-text-color-default hover:bg-pulsar-core-inverse/5 disabled:pointer-events-none disabled:opacity-50',
			FOCUS_OUTLINE,
		),
	);

	protected isFocused(date: Date): boolean {
		const focused = this.calendar.focusedDate();
		return (
			focused.getFullYear() === date.getFullYear() &&
			focused.getMonth() === date.getMonth() &&
			focused.getDate() === date.getDate()
		);
	}

	/** A stable, timezone-proof key for finding a day's button in the DOM. */
	protected stamp(date: Date): string {
		return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
	}

	protected dayClass(inMonth: boolean, selected: boolean, isToday: boolean): string {
		return hlm(
			'inline-flex size-8 cursor-pointer items-center justify-center rounded-pulsar-default text-sm',
			'hover:bg-pulsar-core-inverse/5',
			'disabled:pointer-events-none disabled:opacity-40',
			FOCUS_OUTLINE,
			'focus-visible:outline-offset-[-2px]',
			// Days borrowed from the neighbouring months stay visible but recede, so the month
			// being shown still reads as a block.
			inMonth ? 'text-pulsar-text-color-default' : 'text-pulsar-text-color-subtle',
			// Today is marked with an underline rather than a fill, so it cannot be mistaken for
			// the selection when both land on the same day.
			isToday && !selected ? 'font-medium underline decoration-pulsar-primary underline-offset-4' : '',
			selected ? 'bg-pulsar-primary text-pulsar-primary-background-text hover:bg-pulsar-primary' : '',
		);
	}

	protected onKeydown(event: KeyboardEvent): void {
		const handlers: Record<string, () => void> = {
			ArrowLeft: () => this.calendar.moveFocus(-1),
			ArrowRight: () => this.calendar.moveFocus(1),
			ArrowUp: () => this.calendar.moveFocus(-7),
			ArrowDown: () => this.calendar.moveFocus(7),
			Home: () => this.calendar.moveFocusToWeekEdge('start'),
			End: () => this.calendar.moveFocusToWeekEdge('end'),
			PageUp: () => this.calendar.moveFocusMonths(-1),
			PageDown: () => this.calendar.moveFocusMonths(1),
		};

		const handler = handlers[event.key];
		if (!handler) return;

		event.preventDefault();
		handler();

		// Angular has not re-rendered the grid yet, so move the DOM focus after this turn —
		// otherwise focus is left on a button that is about to be reused for another date.
		queueMicrotask(() => this._focusActiveDay());
	}

	private _focusActiveDay(): void {
		const grid = this._grid()?.nativeElement;
		if (!grid) return;

		const target = grid.querySelector<HTMLButtonElement>(`[data-date="${this.stamp(this.calendar.focusedDate())}"]`);
		target?.focus({ preventScroll: false });
	}
}
