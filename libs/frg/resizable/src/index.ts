import { FrgResizableGroup } from './lib/frg-resizable-group';
import { FrgResizableHandle } from './lib/frg-resizable-handle';
import { FrgResizablePanel } from './lib/frg-resizable-panel';

export * from './lib/frg-resizable-group';
export * from './lib/frg-resizable-handle';
export * from './lib/frg-resizable-panel';

export const FrgResizableImports = [FrgResizableGroup, FrgResizablePanel, FrgResizableHandle] as const;
