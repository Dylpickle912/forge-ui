import { Directive } from '@angular/core';
import { OrePopover, provideOrePopoverConfig, provideOrePopoverDefaultOptions } from '@forge-ui/ore/popover';
import { OreSelectMultiple } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSelectMultiple],frg-select-multiple',
	providers: [
		provideOrePopoverConfig({
			align: 'start',
			sideOffset: 6,
		}),
		provideOrePopoverDefaultOptions({ role: null }),
	],
	hostDirectives: [
		{
			directive: OreSelectMultiple,
			inputs: ['disabled', 'value', 'isItemEqualToValue', 'itemToString'],
			outputs: ['valueChange'],
		},
		{
			directive: OrePopover,
			inputs: ['align', 'closeOnOutsidePointerEvents', 'sideOffset', 'state', 'offsetX'],
			outputs: ['stateChanged', 'closed'],
		},
	],
	host: { 'data-slot': 'select' },
})
export class FrgSelectMultiple {
	constructor() {
		classes(() => 'block');
	}
}
