import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'ul[frgPaginationContent]',
	host: { 'data-slot': 'pagination-content' },
})
export class FrgPaginationContent {
	constructor() {
		classes(() => 'forge-pagination-content flex items-center');
	}
}
