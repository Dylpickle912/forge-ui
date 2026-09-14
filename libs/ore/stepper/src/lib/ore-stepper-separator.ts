import { Directive } from '@angular/core';
import { injectOreStepper } from './ore-stepper.token';

/** Decorative connector drawn between step headers. */
@Directive({
	selector: '[oreStepperSeparator]',
	exportAs: 'oreStepperSeparator',
	host: {
		'aria-hidden': 'true',
		'[attr.data-orientation]': '_stepper.orientation()',
	},
})
export class OreStepperSeparator {
	protected readonly _stepper = injectOreStepper();
}
