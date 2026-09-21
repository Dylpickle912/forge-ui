import {
	afterNextRender,
	ChangeDetectionStrategy,
	Component,
	computed,
	ElementRef,
	inject,
	Injector,
	input,
	viewChild,
} from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnCalendar } from '../../../brain/calendar/brn-calendar';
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
			directive: BrnCalendar,
			inputs: [
				'value',
				'min',
				'max',
				'weekStartsOn',
				'locale',
				'calendarSystem',
				'dateDisabled',
				'rangeStart',
				'rangeEnd',
				'disabled',
			],
			outputs: ['valueChange', 'changed', 'periodChanged', 'dayHovered'],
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
				[disabled]="!calendar.canGoToPeriod(-1)"
				[attr.aria-label]="previousLabel()"
				(click)="calendar.goToPeriod(-1)"
			>
				<span aria-hidden="true">‹</span>
			</button>

			<!-- aria-live so paging with the buttons is announced; the grid's own label repeats
			     it for anyone arrowing across a month boundary. -->
			<div class="text-sm font-medium text-forge-text-color-strong" aria-live="polite">
				{{ calendar.periodLabel() }}
			</div>

			<button
				type="button"
				[class]="navClass()"
				[disabled]="!calendar.canGoToPeriod(1)"
				[attr.aria-label]="nextLabel()"
				(click)="calendar.goToPeriod(1)"
			>
				<span aria-hidden="true">›</span>
			</button>
		</div>

		<table class="border-collapse" role="grid" (mouseleave)="calendar.dayHovered.emit(null)" [attr.aria-label]="calendar.periodLabel()">
			<thead>
				<tr>
					@for (day of calendar.weekdays(); track $index) {
						<th
							scope="col"
							class="size-8 text-center text-xs font-normal text-forge-text-color-subtle"
							[attr.abbr]="day"
						>
							{{ day }}
						</th>
					}
				</tr>
			</thead>
			<tbody #grid>
				@for (week of calendar.weeks(); track week[0].day) {
					<tr>
						@for (cell of week; track cell.day) {
							<td class="p-0" [attr.data-in-range]="calendar.isInRange(cell.day) || null">
								<button
									type="button"
									[class]="dayClass(cell.inPeriod, calendar.isSelected(cell.day), cell.isToday, cell.intercalary)"
									[attr.data-date]="cell.day"
									[attr.data-intercalary]="cell.intercalary || null"
									[attr.data-in-range]="calendar.isInRange(cell.day) || null"
									[attr.data-range-start]="calendar.isRangeStart(cell.day) || null"
									[attr.data-range-end]="calendar.isRangeEnd(cell.day) || null"
									(mouseenter)="calendar.dayHovered.emit(cell.day)"
									[attr.tabindex]="calendar.focusedDay() === cell.day ? 0 : -1"
									[attr.aria-selected]="calendar.isSelected(cell.day)"
									[attr.aria-current]="cell.isToday ? 'date' : null"
									[attr.aria-label]="calendar.describe(cell.day)"
									[disabled]="calendar.isDisabled(cell.day)"
									(click)="calendar.select(cell.day)"
								>
									{{ cell.dayOfPeriod }}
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
	protected readonly calendar = inject(BrnCalendar, { self: true });
	private readonly _grid = viewChild<ElementRef<HTMLElement>>('grid');
	private readonly _injector = inject(Injector);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'inline-block rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-default p-3',
			this.userClass(),
		),
	);

	protected readonly navClass = computed(() =>
		hlm(
			'inline-flex size-7 cursor-pointer items-center justify-center rounded-forge-default border border-forge-border-color-default text-forge-text-color-default hover:bg-forge-core-inverse/5 disabled:pointer-events-none disabled:opacity-50',
			FOCUS_OUTLINE,
		),
	);

	/**
	 * "Previous month" is wrong for a calendar whose periods are not all months — a Realms
	 * calendar pages onto Midwinter, which is a festival day.
	 */
	protected readonly previousLabel = computed(() => 'Previous ' + this._periodNoun());
	protected readonly nextLabel = computed(() => 'Next ' + this._periodNoun());

	private _periodNoun(): string {
		const parts = this.calendar.periodParts();
		return this.calendar.system().periods(parts.year).some((period) => period.intercalary) ? 'period' : 'month';
	}

	protected dayClass(inMonth: boolean, selected: boolean, isToday: boolean, intercalary = false): string {
		// The span between the ends is tinted on the cell rather than the button, so the
		// shading runs edge to edge instead of leaving a gap between each day.
		return hlm(
			'inline-flex size-8 cursor-pointer items-center justify-center rounded-forge-default text-sm',
			'hover:bg-forge-core-inverse/5',
			'in-data-[in-range]:bg-forge-primary-background-transparent in-data-[in-range]:rounded-none',
			'disabled:pointer-events-none disabled:opacity-40',
			FOCUS_OUTLINE,
			'focus-visible:outline-offset-[-2px]',
			// Days borrowed from the neighbouring months stay visible but recede, so the month
			// being shown still reads as a block.
			inMonth ? 'text-forge-text-color-default' : 'text-forge-text-color-subtle',
			// Today is marked with an underline rather than a fill, so it cannot be mistaken for
			// the selection when both land on the same day.
			isToday && !selected ? 'font-medium underline decoration-forge-primary underline-offset-4' : '',
			// A day belonging to no month is marked as its own thing rather than left looking
			// like an ordinary one — a festival is not the 1st of anything.
			intercalary && !selected ? 'italic text-forge-primary-text' : '',
			selected ? 'bg-forge-primary text-forge-primary-background-text hover:bg-forge-primary' : '',
		);
	}

	protected onKeydown(event: KeyboardEvent): void {
		const handlers: Record<string, () => void> = {
			ArrowLeft: () => this.calendar.moveFocus(-1),
			ArrowRight: () => this.calendar.moveFocus(1),
			// Up and down move by a whole week, which is seven days here and ten in a tenday.
			ArrowUp: () => this.calendar.moveFocus(-this.calendar.system().weekLength),
			ArrowDown: () => this.calendar.moveFocus(this.calendar.system().weekLength),
			Home: () => this.calendar.moveFocusToWeekEdge('start'),
			End: () => this.calendar.moveFocusToWeekEdge('end'),
			PageUp: () => this.calendar.moveFocusPeriods(-1),
			PageDown: () => this.calendar.moveFocusPeriods(1),
		};

		const handler = handlers[event.key];
		if (!handler) return;

		event.preventDefault();
		handler();

		// Wait for the render, not just the microtask queue. Moving within the month only needs
		// the next turn, but PageUp and PageDown re-render the whole grid, and the day being
		// moved to does not exist in the DOM until that render has happened — focusing early
		// found nothing and dropped the user on <body>, out of the calendar entirely.
		afterNextRender(() => this._focusActiveDay(), { injector: this._injector });
	}

	private _focusActiveDay(): void {
		const grid = this._grid()?.nativeElement;
		if (!grid) return;

		const target = grid.querySelector<HTMLButtonElement>(`[data-date="${this.calendar.focusedDay()}"]`);
		target?.focus({ preventScroll: false });
	}
}
