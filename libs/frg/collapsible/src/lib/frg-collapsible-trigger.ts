import { Directive } from '@angular/core';
import { OreCollapsibleTrigger } from '@forge-ui/ore/collapsible';

@Directive({
	selector: 'button[frgCollapsibleTrigger]',
	hostDirectives: [{ directive: OreCollapsibleTrigger, inputs: ['type'] }],
	host: { 'data-slot': 'collapsible-trigger' },
})
export class FrgCollapsibleTrigger {}
