import type { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, Directive, input } from '@angular/core';
import {
	injectOreStepper,
	type OreStepperStepLike,
	type OreStepperStepState,
	provideOreStepperStep,
} from './ore-stepper.token';

/**
 * A single step. Its index is its position among sibling steps. Provides itself so a nested
 * `oreStepperTrigger` / `oreStepperContent` can resolve their state.
 */
@Directive({
	selector: '[oreStepperStep]',
	exportAs: 'oreStepperStep',
	providers: [provideOreStepperStep(OreStepperStep)],
	host: {
		'[attr.data-state]': 'state()',
		'[attr.data-active]': 'active() ? "" : null',
		'[attr.data-completed]': 'completed() ? "" : null',
		'[attr.data-disabled]': 'disabled() ? "" : null',
	},
})
export class OreStepperStep implements OreStepperStepLike {
	private readonly _stepper = injectOreStepper();

	/** Explicitly mark this step complete. When unset, a step is complete once it's before the active one. */
	public readonly completedInput = input<boolean | undefined, BooleanInput>(undefined, {
		alias: 'completed',
		transform: (value: BooleanInput) => (value === undefined ? undefined : booleanAttribute(value)),
	});

	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** This step's index among its siblings. */
	public readonly index = computed<number>(() => {
		const self: OreStepperStepLike = this;
		return this._stepper.steps().findIndex((step) => step === self);
	});

	public readonly active = computed(() => this._stepper.activeStep() === this.index());

	public readonly completed = computed(() => this.completedInput() ?? this.index() < this._stepper.activeStep());

	public readonly state = computed<OreStepperStepState>(() =>
		this.active() ? 'active' : this.completed() ? 'completed' : 'inactive',
	);
}
