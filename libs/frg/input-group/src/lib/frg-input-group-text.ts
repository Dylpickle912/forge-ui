import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgInputGroupText],frg-input-group-text',
})
export class FrgInputGroupText {
	constructor() {
		classes(() => 'forge-input-group-text flex items-center [&_ng-icon]:pointer-events-none');
	}
}
