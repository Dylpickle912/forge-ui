import { Directive } from '@angular/core';
import { OreSelectGroup } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSelectGroup],frg-select-group',
	hostDirectives: [{ directive: OreSelectGroup }],
	host: { 'data-slot': 'select-group' },
})
export class FrgSelectGroup {
	constructor() {
		classes(() => 'forge-select-group');
	}
}
