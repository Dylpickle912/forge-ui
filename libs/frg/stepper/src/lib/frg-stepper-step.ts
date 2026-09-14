import { Directive } from '@angular/core';
import { OreStepperStep } from '@forge-ui/ore/stepper';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgStepperStep],frg-stepper-step',
	hostDirectives: [{ directive: OreStepperStep, inputs: ['completed', 'disabled'] }],
	host: { 'data-slot': 'stepper-step' },
})
export class FrgStepperStep {
	constructor() {
		classes(() => 'forge-stepper-step flex flex-1 items-center gap-2 data-[disabled]:opacity-50');
	}
}
