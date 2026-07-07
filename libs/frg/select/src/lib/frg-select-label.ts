import { Directive } from '@angular/core';
import { OreSelectLabel } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSelectLabel],frg-select-label',
	hostDirectives: [{ directive: OreSelectLabel, inputs: ['id'] }],
	host: { 'data-slot': 'select-label' },
})
export class FrgSelectLabel {
	constructor() {
		classes(() => 'forge-select-label flex');
	}
}
