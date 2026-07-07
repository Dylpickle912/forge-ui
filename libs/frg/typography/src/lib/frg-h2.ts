import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgH2 =
	'scroll-m-20 border-border border-b pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0';

@Directive({
	selector: '[frgH2]',
})
export class FrgH2 {
	constructor() {
		classes(() => frgH2);
	}
}
