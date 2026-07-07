import { Directive } from '@angular/core';
import { OrePopover } from '@forge-ui/ore/popover';

@Directive({
	selector: '[frgPopover],frg-popover',
	hostDirectives: [
		{
			directive: OrePopover,
			inputs: ['align', 'attachTo', 'autoFocus', 'closeOnOutsidePointerEvents', 'offsetX', 'sideOffset', 'state'],
			outputs: ['stateChanged', 'closed'],
		},
	],
	host: { 'data-slot': 'popover' },
})
export class FrgPopover {}
