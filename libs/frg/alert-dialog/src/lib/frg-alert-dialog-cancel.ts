import { Directive, input } from '@angular/core';
import { OreDialogClose } from '@forge-ui/ore/dialog';
import { FrgButton, provideOreButtonConfig } from '@forge-ui/frg/button';

@Directive({
	selector: 'button[frgAlertDialogCancel]',
	providers: [provideOreButtonConfig({ variant: 'outline' })],
	hostDirectives: [OreDialogClose, { directive: FrgButton, inputs: ['variant', 'size'] }],
	host: { 'data-slot': 'alert-dialog-cancel', '[type]': 'type()' },
})
export class FrgAlertDialogCancel {
	public readonly type = input<'button' | 'submit' | 'reset'>('button');
}
