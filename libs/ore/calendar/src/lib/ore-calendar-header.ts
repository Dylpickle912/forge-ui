import { Directive, input } from '@angular/core';

let uniqueId = 0;

@Directive({
	selector: '[oreCalendarHeader]',
	host: {
		'[id]': 'id()',
		'aria-live': 'polite',
		role: 'presentation',
	},
})
export class OreCalendarHeader {
	/** The unique id for the header */
	public readonly id = input<string>(`ore-calendar-header-${++uniqueId}`);
}
