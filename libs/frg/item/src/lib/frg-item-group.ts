import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemGroup],frg-item-group',
	host: { 'data-slot': 'item-group' },
})
export class FrgItemGroup {
	constructor() {
		classes(() => 'forge-item-group group/item-group flex w-full flex-col');
	}
}
