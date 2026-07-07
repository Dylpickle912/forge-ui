import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemDescription],frg-item-description',
	host: { 'data-slot': 'item-description' },
})
export class FrgItemDescription {
	constructor() {
		classes(
			() =>
				'forge-item-description [&>a:hover]:text-primary line-clamp-2 flex font-normal [&>a]:underline [&>a]:underline-offset-4',
		);
	}
}
