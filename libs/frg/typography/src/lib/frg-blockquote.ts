import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgBlockquote = 'mt-6 border-border border-l-2 pl-6 italic';

@Directive({
	selector: '[frgBlockquote]',
})
export class FrgBlockquote {
	constructor() {
		classes(() => frgBlockquote);
	}
}
