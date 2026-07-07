import { Directive } from '@angular/core';

@Directive({
	selector: '[oreCalendarCell]',
	host: {
		role: 'presentation',
	},
})
export class OreCalendarCell {}
