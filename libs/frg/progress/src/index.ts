import { FrgProgress } from './lib/frg-progress';
import { FrgProgressIndicator } from './lib/frg-progress-indicator';

export * from './lib/frg-progress';
export * from './lib/frg-progress-indicator';

export const FrgProgressImports = [FrgProgress, FrgProgressIndicator] as const;
