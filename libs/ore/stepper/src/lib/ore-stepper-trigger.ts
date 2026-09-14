import { Directive } from '@angular/core';
import { injectOreStepper, injectOreStepperStep } from './ore-stepper.token';

/** Clickable header for a step. Navigates to its step when navigation is allowed. */
@Directive({
	selector: 'button[oreStepperTrigger]',
	exportAs: 'oreStepperTrigger',
	host: {
		type: 'button',
		'[attr.data-state]': '_step.state()',
		'[attr.aria-current]': '_step.active() ? "step" : null',
		'[disabled]': '_disabled()',
		'(click)': 'select()',
	},
})
export class OreStepperTrigger {
	private readonly _stepper = injectOreStepper();
	protected readonly _step = injectOreStepperStep();

	protected _disabled(): boolean {
		return this._step.disabled() || !this._stepper.canNavigateTo(this._step.index());
	}

	protected select(): void {
		this._stepper.goTo(this._step.index());
	}
}
