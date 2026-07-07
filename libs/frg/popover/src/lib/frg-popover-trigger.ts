import { Directive } from '@angular/core';
import { OrePopoverTrigger } from '@forge-ui/ore/popover';

@Directive({
	selector: 'button[frgPopoverTrigger],button[frgPopoverTriggerFor]',
	hostDirectives: [
		{ directive: OrePopoverTrigger, inputs: ['id', 'orePopoverTriggerFor: frgPopoverTriggerFor', 'type'] },
	],
	host: { 'data-slot': 'popover-trigger' },
})
export class FrgPopoverTrigger {}
