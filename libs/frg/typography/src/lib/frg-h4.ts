import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgH4 = 'scroll-m-20 text-xl font-semibold tracking-tight';

@Directive({
	selector: '[frgH4]',
})
export class FrgH4 {
	constructor() {
		classes(() => frgH4);
	}
}
