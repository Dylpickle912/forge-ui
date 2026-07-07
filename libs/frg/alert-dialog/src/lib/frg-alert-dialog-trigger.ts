import { Directive } from '@angular/core';
import { OreAlertDialogTrigger } from '@forge-ui/ore/alert-dialog';

@Directive({
	selector: 'button[frgAlertDialogTrigger],button[frgAlertDialogTriggerFor]',
	hostDirectives: [
		{ directive: OreAlertDialogTrigger, inputs: ['id', 'oreAlertDialogTriggerFor: frgAlertDialogTriggerFor', 'type'] },
	],
	host: { 'data-slot': 'alert-dialog-trigger' },
})
export class FrgAlertDialogTrigger {}
