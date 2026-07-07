import { Directive } from '@angular/core';
import { OreDialogClose } from '@forge-ui/ore/dialog';

@Directive({
	selector: 'button[frgDialogClose]',
	hostDirectives: [OreDialogClose],
	host: { 'data-slot': 'dialog-close' },
})
export class FrgDialogClose {}
