import { OreProgress } from './lib/ore-progress';
import { OreProgressIndicator } from './lib/ore-progress-indicator';

export { injectOreProgress } from './lib/ore-progress.token';

export * from './lib/ore-progress';
export * from './lib/ore-progress-indicator';

export const OreProgressImports = [OreProgress, OreProgressIndicator] as const;
