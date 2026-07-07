import { Directive } from '@angular/core';
import { OreDialogTrigger } from '@forge-ui/ore/dialog';

@Directive({
	selector: 'button[frgDialogTrigger],button[frgDialogTriggerFor]',
	hostDirectives: [{ directive: OreDialogTrigger, inputs: ['id', 'oreDialogTriggerFor: frgDialogTriggerFor', 'type'] }],
	host: { 'data-slot': 'dialog-trigger' },
})
export class FrgDialogTrigger {}
