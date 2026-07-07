import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'main[frgSidebarInset]',
	host: { 'data-slot': 'sidebar-inset' },
})
export class FrgSidebarInset {
	constructor() {
		classes(() => 'forge-sidebar-inset relative flex w-full flex-1 flex-col');
	}
}
