import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({ selector: '[frgSelectValuesContent],frg-select-values-content' })
export class FrgSelectValuesContent {
	constructor() {
		classes(() => 'forge-select-values-content flex');
	}
}
