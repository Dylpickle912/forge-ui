import { FrgPopover } from './lib/frg-popover';
import { FrgPopoverContent } from './lib/frg-popover-content';
import { FrgPopoverDescription } from './lib/frg-popover-description';
import { FrgPopoverHeader } from './lib/frg-popover-header';
import { FrgPopoverPortal } from './lib/frg-popover-portal';
import { FrgPopoverTitle } from './lib/frg-popover-title';
import { FrgPopoverTrigger } from './lib/frg-popover-trigger';

export * from './lib/frg-popover';
export * from './lib/frg-popover-content';
export * from './lib/frg-popover-description';
export * from './lib/frg-popover-header';
export * from './lib/frg-popover-portal';
export * from './lib/frg-popover-title';
export * from './lib/frg-popover-trigger';

export const FrgPopoverImports = [
	FrgPopover,
	FrgPopoverContent,
	FrgPopoverDescription,
	FrgPopoverHeader,
	FrgPopoverPortal,
	FrgPopoverTitle,
	FrgPopoverTrigger,
] as const;
