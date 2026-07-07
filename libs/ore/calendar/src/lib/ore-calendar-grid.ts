import { Directive } from '@angular/core';
import { injectOreCalendar } from './ore-calendar.token';

@Directive({
	selector: '[oreCalendarGrid]',
	host: {
		role: 'grid',
		'[attr.aria-labelledby]': '_calendar.header()?.id()',
	},
})
export class OreCalendarGrid<T> {
	/** Access the calendar component */
	protected readonly _calendar = injectOreCalendar<T>();
}
