import { OreRadio } from './lib/ore-radio';
import { OreRadioGroup } from './lib/ore-radio-group';

export * from './lib/ore-radio';
export * from './lib/ore-radio-group';
export * from './lib/ore-radio-group.token';

export const OreRadioGroupImports = [OreRadioGroup, OreRadio] as const;
