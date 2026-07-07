import { FrgMenubar } from './lib/frg-menubar';
import { FrgMenubarTrigger } from './lib/frg-menubar-trigger';

export * from './lib/frg-menubar';
export * from './lib/frg-menubar-token';
export * from './lib/frg-menubar-trigger';

export const FrgMenubarImports = [FrgMenubar, FrgMenubarTrigger] as const;
