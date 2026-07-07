import { Directive } from '@angular/core';
import { OreAutocompleteSearch } from '@forge-ui/ore/autocomplete';
import { OrePopover, provideOrePopoverConfig, provideOrePopoverDefaultOptions } from '@forge-ui/ore/popover';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteSearch],frg-autocomplete-search',
	providers: [
		provideOrePopoverConfig({
			align: 'start',
			sideOffset: 6,
		}),
		provideOrePopoverDefaultOptions({ role: null }),
	],
	hostDirectives: [
		{
			directive: OreAutocompleteSearch,
			inputs: ['autoHighlight', 'disabled', 'value', 'search', 'itemToString'],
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
export class FrgAutocompleteSearch {
	constructor() {
		classes(() => 'block');
	}
}
