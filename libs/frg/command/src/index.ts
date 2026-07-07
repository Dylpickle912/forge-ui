import { FrgCommand } from './lib/frg-command';
import { FrgCommandDialog } from './lib/frg-command-dialog';
import { FrgCommandEmpty } from './lib/frg-command-empty';
import { FrgCommandEmptyState } from './lib/frg-command-empty-state';
import { FrgCommandGroup } from './lib/frg-command-group';
import { FrgCommandGroupLabel } from './lib/frg-command-group-label';
import { FrgCommandInput } from './lib/frg-command-input';
import { FrgCommandItem } from './lib/frg-command-item';
import { FrgCommandList } from './lib/frg-command-list';
import { FrgCommandSeparator } from './lib/frg-command-separator';
import { FrgCommandShortcut } from './lib/frg-command-shortcut';

export * from './lib/frg-command';
export * from './lib/frg-command-dialog';
export * from './lib/frg-command-empty';
export * from './lib/frg-command-empty-state';
export * from './lib/frg-command-group';
export * from './lib/frg-command-group-label';
export * from './lib/frg-command-input';
export * from './lib/frg-command-item';
export * from './lib/frg-command-list';
export * from './lib/frg-command-separator';
export * from './lib/frg-command-shortcut';

export const FrgCommandImports = [
	FrgCommand,
	FrgCommandDialog,
	FrgCommandEmpty,
	FrgCommandEmptyState,
	FrgCommandGroup,
	FrgCommandGroupLabel,
	FrgCommandInput,
	FrgCommandItem,
	FrgCommandList,
	FrgCommandSeparator,
	FrgCommandShortcut,
] as const;
