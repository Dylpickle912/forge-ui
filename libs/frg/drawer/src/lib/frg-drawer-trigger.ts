import { Directive } from '@angular/core';
import { OreDrawerTrigger } from '@forge-ui/ore/drawer';

@Directive({
	selector: 'button[frgDrawerTrigger]',
	hostDirectives: [{ directive: OreDrawerTrigger, inputs: ['id', 'direction', 'type'] }],
	host: { 'data-slot': 'drawer-trigger' },
})
export class FrgDrawerTrigger {}
