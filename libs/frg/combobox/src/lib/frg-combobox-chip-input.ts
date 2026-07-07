import { Directive } from '@angular/core';
import { OreComboboxChipInput } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'input[frgComboboxChipInput]',
	hostDirectives: [{ directive: OreComboboxChipInput, inputs: ['id', 'aria-invalid'] }],
	host: { 'data-slot': 'combobox-chip-input' },
})
export class FrgComboboxChipInput {
	constructor() {
		classes(() => 'forge-combobox-chip-input min-w-16 flex-1 outline-none');
	}
}
