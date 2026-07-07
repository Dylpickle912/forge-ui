import { Directive } from '@angular/core';
import { OreAutocomplete } from '@forge-ui/ore/autocomplete';
import { OrePopover, provideOrePopoverConfig, provideOrePopoverDefaultOptions } from '@forge-ui/ore/popover';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocomplete],frg-autocomplete',
	providers: [
		provideOrePopoverConfig({
			align: 'start',
			sideOffset: 6,
		}),
		provideOrePopoverDefaultOptions({ role: null }),
	],
	hostDirectives: [
		{
			directive: OreAutocomplete,
			inputs: ['autoHighlight', 'disabled', 'value', 'search', 'itemToString', 'isItemEqualToValue'],
			outputs: ['valueChange', 'searchChange'],
		},
		{
			directive: OrePopover,
			inputs: ['align', 'closeOnOutsidePointerEvents', 'sideOffset', 'state', 'offsetX'],
			outputs: ['stateChanged', 'closed'],
		},
	],
	host: { 'data-slot': 'autocomplete' },
})
export class FrgAutocomplete {
	constructor() {
		classes(() => 'block');
	}
}
