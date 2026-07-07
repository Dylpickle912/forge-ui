import { FrgEmpty } from './lib/frg-empty';
import { FrgEmptyContent } from './lib/frg-empty-content';
import { FrgEmptyDescription } from './lib/frg-empty-description';
import { FrgEmptyHeader } from './lib/frg-empty-header';
import { FrgEmptyMedia } from './lib/frg-empty-media';
import { FrgEmptyTitle } from './lib/frg-empty-title';

export * from './lib/frg-empty';
export * from './lib/frg-empty-content';
export * from './lib/frg-empty-description';
export * from './lib/frg-empty-header';
export * from './lib/frg-empty-media';
export * from './lib/frg-empty-title';

export const FrgEmptyImports = [
	FrgEmpty,
	FrgEmptyContent,
	FrgEmptyDescription,
	FrgEmptyHeader,
	FrgEmptyTitle,
	FrgEmptyMedia,
] as const;
