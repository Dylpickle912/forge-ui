import type { ComponentType } from '@angular/cdk/portal';
import { InjectionToken, type ValueProvider } from '@angular/core';
import { injectOreDialogContext, type OreDialogOptions } from '@forge-ui/ore/dialog';

export type ConfirmationColor = 'primary' | 'success' | 'danger' | 'info' | 'warning';

/** Per-call configuration for {@link OreConfirmationService.confirm}. */
export interface ConfirmationConfig {
	/** Heading of the dialog. */
	title?: string;
	/** Body copy explaining the consequence. */
	description?: string;
	/** Confirm button label. */
	confirmText?: string;
	/** Cancel button label. */
	cancelText?: string;
	/** Colour of the confirm button (e.g. `danger` for destructive actions). */
	confirmColor?: ConfirmationColor;
	/** The component rendered as the dialog body. Defaults to the provided default (e.g. the styled `frg` one). */
	component?: ComponentType<unknown>;
	/** Extra dialog options forwarded to the underlying `OreDialogService`. */
	dialogOptions?: Partial<OreDialogOptions>;
}

export const DEFAULT_CONFIRMATION_CONFIG: ConfirmationConfig = {
	title: 'Are you sure?',
	description: '',
	confirmText: 'Confirm',
	cancelText: 'Cancel',
	confirmColor: 'primary',
};

export const ORE_CONFIRMATION_DEFAULTS = new InjectionToken<ConfirmationConfig>('ORE_CONFIRMATION_DEFAULTS', {
	providedIn: 'root',
	factory: () => DEFAULT_CONFIRMATION_CONFIG,
});

/** Provide app-wide defaults for confirmation dialogs (including the component that renders them). */
export function provideOreConfirmationDefaults(config: Partial<ConfirmationConfig>): ValueProvider {
	return { provide: ORE_CONFIRMATION_DEFAULTS, useValue: { ...DEFAULT_CONFIRMATION_CONFIG, ...config } };
}

/** The context injected into a confirmation dialog body: the resolved config plus a `close` callback. */
export type ConfirmationContext = ConfirmationConfig & { close: (result?: boolean) => void };

/** Read the confirmation config + `close` inside a confirmation dialog component. */
export function injectConfirmationContext(): ConfirmationContext {
	return injectOreDialogContext<ConfirmationContext>();
}
