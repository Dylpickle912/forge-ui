import type { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, contentChildren, Directive, input, model, output } from '@angular/core';
import {
	type OreStepperBase,
	type OreStepperOrientation,
	OreStepperStepToken,
	provideOreStepper,
} from './ore-stepper.token';

/**
 * Headless stepper. Owns the active step index and orchestrates navigation. Steps are discovered from
 * projected `oreStepperStep` elements (their order is their index). In `linear` mode, forward jumps are
 * only allowed via `next()`; users may still click back to earlier steps.
 */
@Directive({
	selector: '[oreStepper]',
	exportAs: 'oreStepper',
	providers: [provideOreStepper(OreStepper)],
	host: {
		role: 'group',
		'aria-roledescription': 'progress',
		'[attr.data-orientation]': 'orientation()',
	},
})
export class OreStepper implements OreStepperBase {
	/** The active step index (0-based). Two-way bindable via `[(activeStep)]`. */
	public readonly activeStep = model<number>(0);

	/** Layout hint exposed as `data-orientation`. */
	public readonly orientation = input<OreStepperOrientation>('horizontal');

	/** When true, forward navigation is only allowed one step at a time via `next()`. */
	public readonly linear = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** Emits the new index whenever the active step changes through the stepper API. */
	public readonly stepChange = output<number>();

	public readonly steps = contentChildren(OreStepperStepToken, { descendants: true });

	public readonly stepCount = computed(() => this.steps().length);

	public next(): void {
		this._setActive(this.activeStep() + 1);
	}

	public previous(): void {
		this._setActive(this.activeStep() - 1);
	}

	public goTo(index: number): void {
		if (!this.canNavigateTo(index)) return;
		this._setActive(index);
	}

	public canNavigateTo(index: number): boolean {
		if (index < 0 || index >= this.stepCount()) return false;
		if (this.steps()[index]?.disabled()) return false;
		if (!this.linear()) return true;
		// Linear: allow revisiting the current or earlier steps; forward only via next().
		return index <= this.activeStep();
	}

	public isActive(index: number): boolean {
		return this.activeStep() === index;
	}

	private _setActive(index: number): void {
		if (index < 0 || index >= this.stepCount() || index === this.activeStep()) return;
		this.activeStep.set(index);
		this.stepChange.emit(index);
	}
}
