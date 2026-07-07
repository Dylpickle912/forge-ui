import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDrawerFooter],frg-drawer-footer',
	host: { 'data-slot': 'drawer-footer' },
})
export class FrgDrawerFooter {
	constructor() {
		classes(() => 'forge-drawer-footer mt-auto flex flex-col');
	}
}
