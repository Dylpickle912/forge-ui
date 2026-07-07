import { FrgKbd } from './lib/frg-kbd';
import { FrgKbdGroup } from './lib/frg-kbd-group';

export * from './lib/frg-kbd';
export * from './lib/frg-kbd-group';

export const FrgKbdImports = [FrgKbd, FrgKbdGroup] as const;
