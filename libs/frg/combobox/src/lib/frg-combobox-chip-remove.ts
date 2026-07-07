import { Directive } from '@angular/core';
import { OreComboboxChipRemove } from '@forge-ui/ore/combobox';
import { buttonVariants } from '@forge-ui/frg/button';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'button[frgComboboxChipRemove]',
	hostDirectives: [OreComboboxChipRemove],
	host: { 'data-slot': 'combobox-chip-remove' },
})
export class FrgComboboxChipRemove {
	constructor() {
		classes(() => ['forge-combobox-chip-remove', buttonVariants({ variant: 'ghost', size: 'icon-xs' })]);
	}
}
