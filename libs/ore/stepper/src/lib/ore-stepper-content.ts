import { computed, Directive, inject, input } from '@angular/core';
import { injectOreStepper, OreStepperStepToken, type OreStepperStepState } from './ore-stepper.token';

/**
 * Panel for a step's body, hidden unless its step is active. Bind `[step]` to the target index, or
 * nest it inside an `oreStepperStep` to infer the index automatically.
 */
@Directive({
	selector: '[oreStepperContent]',
	exportAs: 'oreStepperContent',
	host: {
		role: 'tabpanel',
		'[attr.data-state]': '_state()',
		'[hidden]': '!_active()',
	},
})
export class OreStepperContent {
	private readonly _stepper = injectOreStepper();
	private readonly _nestedStep = inject(OreStepperStepToken, { optional: true });

	/** The index of the step this panel belongs to. Falls back to a surrounding `oreStepperStep`. */
	public readonly step = input<number | undefined>(undefined);

	private readonly _index = computed(() => this.step() ?? this._nestedStep?.index() ?? -1);

	protected readonly _active = computed(() => this._stepper.activeStep() === this._index());

	protected readonly _state = computed<OreStepperStepState>(() =>
		this._active() ? 'active' : this._index() < this._stepper.activeStep() ? 'completed' : 'inactive',
	);
}
