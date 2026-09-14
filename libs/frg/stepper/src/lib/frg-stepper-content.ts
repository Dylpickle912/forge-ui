import { Directive } from '@angular/core';
import { OreStepperContent } from '@forge-ui/ore/stepper';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgStepperContent],frg-stepper-content',
	hostDirectives: [{ directive: OreStepperContent, inputs: ['step'] }],
	host: { 'data-slot': 'stepper-content' },
})
export class FrgStepperContent {
	constructor() {
		classes(() => 'forge-stepper-content block py-4');
	}
}
