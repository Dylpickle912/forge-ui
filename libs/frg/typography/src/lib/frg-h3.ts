import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgH3 = 'scroll-m-20 text-2xl font-semibold tracking-tight';

@Directive({
	selector: '[frgH3]',
})
export class FrgH3 {
	constructor() {
		classes(() => frgH3);
	}
}
