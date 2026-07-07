import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgLead = 'text-xl text-muted-foreground';

@Directive({
	selector: '[frgLead]',
})
export class FrgLead {
	constructor() {
		classes(() => frgLead);
	}
}
