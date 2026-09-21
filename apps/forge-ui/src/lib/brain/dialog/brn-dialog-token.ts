import { BrnDialogOptions } from './interfaces/brn-dialog-options';
import { inject, InjectionToken, ValueProvider } from '@angular/core';

export interface BrnDialogDefaultOptions {
	attachPositions: BrnDialogOptions['attachPositions'];
	autoFocus: BrnDialogOptions['autoFocus'];
	closeDelay: number;
	closeOnBackdropClick: boolean;
	closeOnOutsidePointerEvents: boolean;
	disableClose: boolean;
	hasBackdrop: boolean;
	positionStrategy: BrnDialogOptions['positionStrategy'];
	restoreFocus: BrnDialogOptions['restoreFocus'];
	role: BrnDialogOptions['role'];
	scrollStrategy: BrnDialogOptions['scrollStrategy'] | 'close' | 'reposition';
}

export const defaultBrnDialogOptions: BrnDialogDefaultOptions = {
	attachPositions: [],
	autoFocus: 'first-tabbable',
	closeDelay: 100,
	closeOnBackdropClick: true,
	closeOnOutsidePointerEvents: false,
	disableClose: false,
	hasBackdrop: true,
	positionStrategy: null,
	restoreFocus: true,
	role: 'dialog',
	scrollStrategy: null
};

const BRN_DIALOG_DEFAULT_OPTIONS = new InjectionToken<BrnDialogDefaultOptions>('brn-dialog-default-options', {
	providedIn: 'root',
	factory: () => defaultBrnDialogOptions,
});

export function provideBrnDialogDefaultOptions(options: Partial<BrnDialogDefaultOptions>): ValueProvider {
	return {
		provide: BRN_DIALOG_DEFAULT_OPTIONS,
		useValue: { ...defaultBrnDialogOptions, ...options }
	};
}

export function injectBrnDialogDefaultOptions(): BrnDialogDefaultOptions {
	return inject(BRN_DIALOG_DEFAULT_OPTIONS, { optional: true }) ?? defaultBrnDialogOptions;
}
