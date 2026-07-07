import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

export const frgCode = 'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold';

@Directive({
	selector: '[frgCode]',
})
export class FrgCode {
	constructor() {
		classes(() => frgCode);
	}
}
