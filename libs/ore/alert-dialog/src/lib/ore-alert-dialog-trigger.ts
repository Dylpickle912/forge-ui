import { Directive, input } from '@angular/core';
import { OreDialog, OreDialogTrigger } from '@forge-ui/ore/dialog';
import type { OreAlertDialog } from './ore-alert-dialog';

@Directive({
	selector: 'button[oreAlertDialogTrigger],button[oreAlertDialogTriggerFor]',
	host: {
		'[id]': 'id()',
		'aria-haspopup': 'dialog',
		'[attr.aria-expanded]': "state() === 'open' ? 'true': 'false'",
		'[attr.data-state]': 'state()',
		'[attr.aria-controls]': 'dialogId()',
		'[type]': 'type()',
	},
})
export class OreAlertDialogTrigger extends OreDialogTrigger {
	public readonly oreAlertDialogTriggerFor = input<OreAlertDialog | undefined>();

	protected override getDialog(): OreDialog | undefined {
		return this.oreAlertDialogTriggerFor() ?? super.getDialog();
	}
}
