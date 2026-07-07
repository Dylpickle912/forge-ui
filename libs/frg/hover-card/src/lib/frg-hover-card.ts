import { Directive } from '@angular/core';
import { OreHoverCard } from '@forge-ui/ore/hover-card';

@Directive({
	selector: '[frgHoverCard],frg-hover-card',
	hostDirectives: [OreHoverCard],
	host: {
		'data-slot': 'hover-card',
	},
})
export class FrgHoverCard {}
