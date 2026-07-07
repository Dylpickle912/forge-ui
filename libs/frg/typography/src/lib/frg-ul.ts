import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgUl = 'my-6 ml-6 list-disc [&>li]:mt-2';

@Directive({
	selector: '[frgUl]',
})
export class FrgUl {
	constructor() {
		classes(() => frgUl);
	}
}
