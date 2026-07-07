import { OreDialog } from './lib/ore-dialog';
import { OreDialogClose } from './lib/ore-dialog-close';
import { OreDialogContent } from './lib/ore-dialog-content';
import { OreDialogDescription } from './lib/ore-dialog-description';
import { OreDialogOverlay } from './lib/ore-dialog-overlay';
import { OreDialogTitle } from './lib/ore-dialog-title';
import { OreDialogTrigger } from './lib/ore-dialog-trigger';

export * from './lib/ore-dialog';
export * from './lib/ore-dialog-close';
export * from './lib/ore-dialog-content';
export * from './lib/ore-dialog-description';
export * from './lib/ore-dialog-options';
export * from './lib/ore-dialog-overlay';
export * from './lib/ore-dialog-ref';
export * from './lib/ore-dialog-state';
export * from './lib/ore-dialog-title';
export * from './lib/ore-dialog-token';
export * from './lib/ore-dialog-trigger';
export * from './lib/ore-dialog-utils';
export * from './lib/ore-dialog.service';

export const OreDialogImports = [
	OreDialog,
	OreDialogOverlay,
	OreDialogTrigger,
	OreDialogClose,
	OreDialogContent,
	OreDialogTitle,
	OreDialogDescription,
] as const;
