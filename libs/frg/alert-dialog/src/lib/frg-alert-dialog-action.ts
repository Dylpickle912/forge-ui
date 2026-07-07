import { Directive, input } from '@angular/core';
import { FrgButton } from '@forge-ui/frg/button';

@Directive({
	selector: 'button[frgAlertDialogAction]',
	hostDirectives: [{ directive: FrgButton, inputs: ['variant', 'size'] }],
	host: { 'data-slot': 'alert-dialog-action', '[type]': 'type()' },
})
export class FrgAlertDialogAction {
	public readonly type = input<'button' | 'submit' | 'reset'>('button');
}
