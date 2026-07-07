import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgP = 'leading-7 [&:not(:first-child)]:mt-6';

@Directive({
	selector: '[frgP]',
})
export class FrgP {
	constructor() {
		classes(() => frgP);
	}
}
