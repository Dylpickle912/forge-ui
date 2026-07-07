import { Directive } from '@angular/core';
import { OreDrawerClose } from '@forge-ui/ore/drawer';

@Directive({
	selector: 'button[frgDrawerClose]',
	hostDirectives: [OreDrawerClose],
	host: { 'data-slot': 'drawer-close' },
})
export class FrgDrawerClose {}
