import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgSmall = 'text-sm font-medium leading-none';

@Directive({
	selector: '[frgSmall]',
})
export class FrgSmall {
	constructor() {
		classes(() => frgSmall);
	}
}
