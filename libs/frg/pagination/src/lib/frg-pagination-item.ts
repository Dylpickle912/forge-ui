import { Directive } from '@angular/core';

@Directive({
	selector: 'li[frgPaginationItem]',
	host: { 'data-slot': 'pagination-item' },
})
export class FrgPaginationItem {}
