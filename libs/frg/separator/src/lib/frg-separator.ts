import { Directive } from '@angular/core';
import { OreSeparator } from '@forge-ui/ore/separator';
import { classes } from '@forge-ui/frg/utils';

export const frgSeparatorClass =
	'inline-flex shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch';

@Directive({
	selector: '[frgSeparator],frg-separator',
	hostDirectives: [{ directive: OreSeparator, inputs: ['orientation', 'decorative'] }],
	host: {
		'data-slot': 'separator',
	},
})
export class FrgSeparator {
	constructor() {
		classes(() => frgSeparatorClass);
	}
}
