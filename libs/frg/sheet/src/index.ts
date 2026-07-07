import { FrgSheet } from './lib/frg-sheet';
import { FrgSheetClose } from './lib/frg-sheet-close';
import { FrgSheetContent } from './lib/frg-sheet-content';
import { FrgSheetDescription } from './lib/frg-sheet-description';
import { FrgSheetFooter } from './lib/frg-sheet-footer';
import { FrgSheetHeader } from './lib/frg-sheet-header';
import { FrgSheetOverlay } from './lib/frg-sheet-overlay';
import { FrgSheetPortal } from './lib/frg-sheet-portal';
import { FrgSheetTitle } from './lib/frg-sheet-title';
import { FrgSheetTrigger } from './lib/frg-sheet-trigger';

export * from './lib/frg-sheet';
export * from './lib/frg-sheet-close';
export * from './lib/frg-sheet-content';
export * from './lib/frg-sheet-description';
export * from './lib/frg-sheet-footer';
export * from './lib/frg-sheet-header';
export * from './lib/frg-sheet-overlay';
export * from './lib/frg-sheet-portal';
export * from './lib/frg-sheet-title';
export * from './lib/frg-sheet-trigger';

export const FrgSheetImports = [
	FrgSheet,
	FrgSheetClose,
	FrgSheetContent,
	FrgSheetDescription,
	FrgSheetFooter,
	FrgSheetHeader,
	FrgSheetOverlay,
	FrgSheetPortal,
	FrgSheetTitle,
	FrgSheetTrigger,
] as const;
