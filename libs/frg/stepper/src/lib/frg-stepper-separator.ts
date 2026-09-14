import { Directive } from '@angular/core';
import { OreStepperSeparator } from '@forge-ui/ore/stepper';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgStepperSeparator],frg-stepper-separator',
	hostDirectives: [OreStepperSeparator],
	host: { 'data-slot': 'stepper-separator' },
})
export class FrgStepperSeparator {
	constructor() {
		classes(
			() =>
				'forge-stepper-separator shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:flex-1 data-[orientation=vertical]:h-8 data-[orientation=vertical]:w-px',
		);
	}
}
