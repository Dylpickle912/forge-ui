import { FrgCard } from './lib/frg-card';
import { FrgCardAction } from './lib/frg-card-action';
import { FrgCardContent } from './lib/frg-card-content';
import { FrgCardDescription } from './lib/frg-card-description';
import { FrgCardFooter } from './lib/frg-card-footer';
import { FrgCardHeader } from './lib/frg-card-header';
import { FrgCardTitle } from './lib/frg-card-title';

export * from './lib/frg-card';
export * from './lib/frg-card-action';
export * from './lib/frg-card-content';
export * from './lib/frg-card-description';
export * from './lib/frg-card-footer';
export * from './lib/frg-card-header';
export * from './lib/frg-card-title';

export const FrgCardImports = [
	FrgCard,
	FrgCardAction,
	FrgCardContent,
	FrgCardDescription,
	FrgCardFooter,
	FrgCardHeader,
	FrgCardTitle,
] as const;
