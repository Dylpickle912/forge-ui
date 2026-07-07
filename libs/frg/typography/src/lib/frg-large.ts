import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgLarge = 'text-lg font-semibold';

@Directive({
	selector: '[frgLarge]',
})
export class FrgLarge {
	constructor() {
		classes(() => frgLarge);
	}
}
