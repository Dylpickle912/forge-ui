import { Directive } from '@angular/core';
import { FrgInput } from '@forge-ui/frg/input';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'input[frgInputGroupInput]',
	hostDirectives: [FrgInput],
	host: { 'data-slot': 'input-group-control' },
})
export class FrgInputGroupInput {
	constructor() {
		classes(() => `forge-input-group-input flex-1`);
	}
}
