import { FrgButtonGroup } from './lib/frg-button-group';
import { FrgButtonGroupSeparator } from './lib/frg-button-group-separator';
import { FrgButtonGroupText } from './lib/frg-button-group-text';

export * from './lib/frg-button-group';
export * from './lib/frg-button-group-separator';
export * from './lib/frg-button-group-text';

export const FrgButtonGroupImports = [FrgButtonGroup, FrgButtonGroupText, FrgButtonGroupSeparator] as const;
