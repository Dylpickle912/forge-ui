import { Directive } from '@angular/core';
import { OreComboboxMultiple } from '@forge-ui/ore/combobox';
import { OrePopover, provideOrePopoverConfig, provideOrePopoverDefaultOptions } from '@forge-ui/ore/popover';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxMultiple],frg-combobox-multiple',
	providers: [
		provideOrePopoverConfig({
			align: 'start',
			sideOffset: 6,
		}),
		provideOrePopoverDefaultOptions({ role: null }),
	],
	hostDirectives: [
		{
			directive: OreComboboxMultiple,
			inputs: [
				'autoHighlight',
				'disabled',
				'filter',
				'search',
				'value',
				'itemToString',
				'filterOptions',
				'isItemEqualToValue',
			],
			outputs: ['searchChange', 'valueChange'],
		},
		{
			directive: OrePopover,
			inputs: ['align', 'closeOnOutsidePointerEvents', 'sideOffset', 'state', 'offsetX'],
			outputs: ['stateChanged', 'closed'],
		},
	],
	host: { 'data-slot': 'combobox' },
})
export class FrgComboboxMultiple {
	constructor() {
		classes(() => 'block');
	}
}
