import { type ExistingProvider, InjectionToken, type Signal, type Type } from '@angular/core';

export interface FrgDatePickerTriggerBase {
	triggerId: Signal<string>;
}

export const FrgDatePickerTriggerToken = new InjectionToken<FrgDatePickerTriggerBase>('FrgDatePickerTriggerToken');

export function provideFrgDatePickerTrigger(instance: Type<FrgDatePickerTriggerBase>): ExistingProvider {
	return { provide: FrgDatePickerTriggerToken, useExisting: instance };
}
