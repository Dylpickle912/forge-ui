import { FrgStepper } from './lib/frg-stepper';
import { FrgStepperContent } from './lib/frg-stepper-content';
import { FrgStepperSeparator } from './lib/frg-stepper-separator';
import { FrgStepperStep } from './lib/frg-stepper-step';
import { FrgStepperTrigger } from './lib/frg-stepper-trigger';

export * from './lib/frg-stepper';
export * from './lib/frg-stepper-content';
export * from './lib/frg-stepper-separator';
export * from './lib/frg-stepper-step';
export * from './lib/frg-stepper-trigger';

export const FrgStepperImports = [
	FrgStepper,
	FrgStepperStep,
	FrgStepperTrigger,
	FrgStepperContent,
	FrgStepperSeparator,
] as const;
