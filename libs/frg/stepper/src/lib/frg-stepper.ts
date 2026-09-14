import { Directive } from '@angular/core';
import { OreStepper } from '@forge-ui/ore/stepper';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgStepper],frg-stepper',
	hostDirectives: [
		{
			directive: OreStepper,
			inputs: ['activeStep', 'orientation', 'linear'],
			outputs: ['activeStepChange', 'stepChange'],
		},
	],
	host: { 'data-slot': 'stepper' },
})
export class FrgStepper {
	constructor() {
		classes(() => 'forge-stepper flex gap-2 data-[orientation=vertical]:flex-col');
	}
}
