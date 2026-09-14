import type { EnvironmentProviders } from '@angular/core';
import { makeEnvironmentProviders } from '@angular/core';
import { type ConfirmationConfig, provideOreConfirmationDefaults } from '@forge-ui/ore/confirmation';
import { FrgConfirmationDialog } from './frg-confirmation-dialog';

/**
 * Wire up `OreConfirmationService` to render the styled `FrgConfirmationDialog`, with an optional
 * override of the default copy/colour. Add to an app's `providers`.
 */
export function provideFrgConfirmation(defaults: Partial<ConfirmationConfig> = {}): EnvironmentProviders {
	return makeEnvironmentProviders([
		provideOreConfirmationDefaults({
			component: FrgConfirmationDialog,
			dialogOptions: { backdropClass: 'forge-dialog-overlay', ...defaults.dialogOptions },
			...defaults,
		}),
	]);
}
