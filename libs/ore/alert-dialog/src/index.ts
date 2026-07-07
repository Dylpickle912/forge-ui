import { OreAlertDialog } from './lib/ore-alert-dialog';
import { OreAlertDialogContent } from './lib/ore-alert-dialog-content';
import { OreAlertDialogDescription } from './lib/ore-alert-dialog-description';
import { OreAlertDialogOverlay } from './lib/ore-alert-dialog-overlay';
import { OreAlertDialogTitle } from './lib/ore-alert-dialog-title';
import { OreAlertDialogTrigger } from './lib/ore-alert-dialog-trigger';

export * from './lib/ore-alert-dialog';
export * from './lib/ore-alert-dialog-content';
export * from './lib/ore-alert-dialog-description';
export * from './lib/ore-alert-dialog-overlay';
export * from './lib/ore-alert-dialog-title';
export * from './lib/ore-alert-dialog-trigger';

export const OreAlertDialogImports = [
	OreAlertDialog,
	OreAlertDialogOverlay,
	OreAlertDialogTrigger,
	OreAlertDialogContent,
	OreAlertDialogTitle,
	OreAlertDialogDescription,
] as const;
