import { FrgNativeSelect } from './lib/frg-native-select';
import { FrgNativeSelectOptGroup } from './lib/frg-native-select-opt-group';
import { FrgNativeSelectOption } from './lib/frg-native-select-option';

export * from './lib/frg-native-select';
export * from './lib/frg-native-select-opt-group';
export * from './lib/frg-native-select-option';

export const FrgNativeSelectImports = [FrgNativeSelect, FrgNativeSelectOption, FrgNativeSelectOptGroup] as const;
