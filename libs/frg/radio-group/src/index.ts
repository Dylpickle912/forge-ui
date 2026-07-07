import { FrgRadio } from './lib/frg-radio';
import { FrgRadioGroup } from './lib/frg-radio-group';
import { FrgRadioIndicator } from './lib/frg-radio-indicator';

export * from './lib/frg-radio';
export * from './lib/frg-radio-group';
export * from './lib/frg-radio-indicator';

export const FrgRadioGroupImports = [FrgRadioGroup, FrgRadio, FrgRadioIndicator] as const;
