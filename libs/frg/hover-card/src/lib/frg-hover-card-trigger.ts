import { Directive } from '@angular/core';
import { OreHoverCardTrigger } from '@forge-ui/ore/hover-card';

@Directive({
	selector: '[frgHoverCardTrigger]',
	hostDirectives: [
		{
			directive: OreHoverCardTrigger,
			inputs: [
				'showDelay',
				'hideDelay',
				'animationDelay',
				'sideOffset',
				'align',
				'oreHoverCardTriggerFor: frgHoverCardTriggerFor',
			],
		},
	],
	host: {
		'data-slot': 'hover-card-trigger',
	},
})
export class FrgHoverCardTrigger {}
