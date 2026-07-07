import { FrgDialog } from './lib/frg-dialog';
import { FrgDialogClose } from './lib/frg-dialog-close';
import { FrgDialogContent } from './lib/frg-dialog-content';
import { FrgDialogDescription } from './lib/frg-dialog-description';
import { FrgDialogFooter } from './lib/frg-dialog-footer';
import { FrgDialogHeader } from './lib/frg-dialog-header';
import { FrgDialogOverlay } from './lib/frg-dialog-overlay';
import { FrgDialogPortal } from './lib/frg-dialog-portal';
import { FrgDialogTitle } from './lib/frg-dialog-title';
import { FrgDialogTrigger } from './lib/frg-dialog-trigger';

export * from './lib/frg-dialog';
export * from './lib/frg-dialog-close';
export * from './lib/frg-dialog-content';
export * from './lib/frg-dialog-description';
export * from './lib/frg-dialog-footer';
export * from './lib/frg-dialog-header';
export * from './lib/frg-dialog-overlay';
export * from './lib/frg-dialog-portal';
export * from './lib/frg-dialog-title';
export * from './lib/frg-dialog-trigger';
export * from './lib/frg-dialog.service';

export const FrgDialogImports = [
	FrgDialog,
	FrgDialogContent,
	FrgDialogDescription,
	FrgDialogFooter,
	FrgDialogHeader,
	FrgDialogOverlay,
	FrgDialogPortal,
	FrgDialogTitle,
	FrgDialogTrigger,
	FrgDialogClose,
] as const;
