import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgH1 = 'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl';

@Directive({
	selector: '[frgH1]',
})
export class FrgH1 {
	constructor() {
		classes(() => frgH1);
	}
}
