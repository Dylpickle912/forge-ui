import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgMuted = 'text-sm text-muted-foreground';

@Directive({
	selector: '[frgMuted]',
})
export class FrgMuted {
	constructor() {
		classes(() => frgMuted);
	}
}
