import { type ExistingProvider, inject, InjectionToken, type Signal, type Type } from '@angular/core';

export type OreStepperOrientation = 'horizontal' | 'vertical';

/** The surface stepper steps/triggers/content use to talk to the stepper. */
export interface OreStepperBase {
	activeStep: Signal<number>;
	orientation: Signal<OreStepperOrientation>;
	linear: Signal<boolean>;
	stepCount: Signal<number>;
	steps: Signal<readonly OreStepperStepLike[]>;

	next: () => void;
	previous: () => void;
	goTo: (index: number) => void;
	canNavigateTo: (index: number) => boolean;
}

export type OreStepperStepState = 'completed' | 'active' | 'inactive';

/** The shape a step exposes to the stepper and to its trigger/content (avoids a hard import cycle). */
export interface OreStepperStepLike {
	index: Signal<number>;
	disabled: Signal<boolean>;
	completed: Signal<boolean>;
	active: Signal<boolean>;
	state: Signal<OreStepperStepState>;
}

export const OreStepperToken = new InjectionToken<OreStepperBase>('OreStepperToken');
export const OreStepperStepToken = new InjectionToken<OreStepperStepLike>('OreStepperStepToken');

export function provideOreStepper(instance: Type<OreStepperBase>): ExistingProvider {
	return { provide: OreStepperToken, useExisting: instance };
}

export function injectOreStepper(): OreStepperBase {
	return inject(OreStepperToken);
}

export function provideOreStepperStep(instance: Type<OreStepperStepLike>): ExistingProvider {
	return { provide: OreStepperStepToken, useExisting: instance };
}

export function injectOreStepperStep(): OreStepperStepLike {
	return inject(OreStepperStepToken);
}
