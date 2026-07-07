import { Directive, input, signal } from '@angular/core';
import { injectExposesStateProvider } from '@forge-ui/ore/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertDialogContent],frg-alert-dialog-content',
	host: {
		'data-slot': 'alert-dialog-content',
		'[attr.data-state]': 'state()',
		'[attr.data-size]': 'size()',
	},
})
export class FrgAlertDialogContent {
	private readonly _stateProvider = injectExposesStateProvider({ optional: true, host: true });
	public readonly state = this._stateProvider?.state ?? signal('closed');

	public readonly size = input<'sm' | 'default'>('default');

	constructor() {
		classes(() => 'forge-alert-dialog-content group/alert-dialog-content grid w-full outline-none');
	}
}
