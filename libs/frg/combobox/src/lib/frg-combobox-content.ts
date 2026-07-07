import { Directive } from '@angular/core';
import { OreComboboxContent } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgComboboxContent],frg-combobox-content',
	hostDirectives: [OreComboboxContent],
})
export class FrgComboboxContent {
	constructor() {
		classes(() => [
			'forge-combobox-content group/combobox-content relative flex w-(--ore-combobox-width) flex-col p-0',
		]);
	}
}
