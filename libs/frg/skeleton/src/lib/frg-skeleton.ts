import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSkeleton],frg-skeleton',
	host: {
		'data-slot': 'skeleton',
	},
})
export class FrgSkeleton {
	constructor() {
		classes(() => 'forge-skeleton block motion-safe:animate-pulse');
	}
}
