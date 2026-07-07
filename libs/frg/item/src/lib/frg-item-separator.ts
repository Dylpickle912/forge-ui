import { Directive } from '@angular/core';
import { OreSeparator } from '@forge-ui/ore/separator';
import { frgSeparatorClass } from '@forge-ui/frg/separator';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemSeparator],frg-item-separator',
	hostDirectives: [{ directive: OreSeparator, inputs: ['orientation'] }],
	host: { 'data-slot': 'item-separator' },
})
export class FrgItemSeparator {
	constructor() {
		classes(() => [frgSeparatorClass, 'forge-item-separator']);
	}
}
