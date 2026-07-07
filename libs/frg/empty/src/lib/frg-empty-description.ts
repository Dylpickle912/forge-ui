import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgEmptyDescription]',
	host: { 'data-slot': 'empty-description' },
})
export class FrgEmptyDescription {
	constructor() {
		classes(
			() =>
				'forge-empty-description text-muted-foreground [&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4',
		);
	}
}
