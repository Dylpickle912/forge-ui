import { Directive } from '@angular/core';
import { OrePopover, provideOrePopoverConfig, provideOrePopoverDefaultOptions } from '@forge-ui/ore/popover';
import { OreSelect } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSelect],frg-select',
	providers: [
		provideOrePopoverConfig({
			align: 'start',
			sideOffset: 6,
		}),
		provideOrePopoverDefaultOptions({ role: null }),
	],
	hostDirectives: [
		{
			directive: OreSelect,
			inputs: ['disabled', 'value', 'isItemEqualToValue', 'itemToString', 'search'],
			outputs: ['valueChange', 'searchChange'],
		},
		{
			directive: OrePopover,
			inputs: ['align', 'closeOnOutsidePointerEvents', 'sideOffset', 'state', 'offsetX'],
			outputs: ['stateChanged', 'closed'],
		},
	],
	host: { 'data-slot': 'select' },
})
export class FrgSelect {
	constructor() {
		classes(() => 'block');
	}
}
