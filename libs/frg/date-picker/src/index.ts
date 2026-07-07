import { FrgDatePicker } from './lib/frg-date-picker';
import { FrgDatePickerAnchor } from './lib/frg-date-picker-anchor';
import { FrgDatePickerInput } from './lib/frg-date-picker-input';
import { FrgDatePickerMulti } from './lib/frg-date-picker-multi';
import { FrgDatePickerTrigger } from './lib/frg-date-picker-trigger';
import { FrgDateRangePicker } from './lib/frg-date-range-picker';

export * from './lib/frg-date-picker';
export * from './lib/frg-date-picker-anchor';
export * from './lib/frg-date-picker-input';
export * from './lib/frg-date-picker-multi';
export * from './lib/frg-date-picker-multi.token';
export * from './lib/frg-date-picker-trigger';
export * from './lib/frg-date-picker-trigger.token';
export * from './lib/frg-date-picker.token';
export * from './lib/frg-date-range-picker';
export * from './lib/frg-date-range-picker.token';

export const FrgDatePickerImports = [
	FrgDatePicker,
	FrgDatePickerAnchor,
	FrgDatePickerInput,
	FrgDatePickerMulti,
	FrgDateRangePicker,
	FrgDatePickerTrigger,
] as const;
