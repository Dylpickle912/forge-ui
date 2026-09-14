import { FrgColorPicker } from './lib/frg-color-picker';
import { FrgColorPickerPanel } from './lib/frg-color-picker-panel';
import { FrgColorPickerPortal } from './lib/frg-color-picker-portal';
import { FrgColorPickerTrigger } from './lib/frg-color-picker-trigger';

export * from './lib/frg-color-picker';
export * from './lib/frg-color-picker-panel';
export * from './lib/frg-color-picker-portal';
export * from './lib/frg-color-picker-trigger';

export const FrgColorPickerImports = [
	FrgColorPicker,
	FrgColorPickerTrigger,
	FrgColorPickerPortal,
	FrgColorPickerPanel,
] as const;
