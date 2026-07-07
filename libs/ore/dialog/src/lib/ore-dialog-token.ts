import { inject, InjectionToken, type ValueProvider } from '@angular/core';
import type { OreDialogOptions } from './ore-dialog-options';

export type OreDialogDefaultOptions = Omit<OreDialogOptions, 'direction' | 'id' | 'providers'>;

export const defaultOptions: OreDialogDefaultOptions = {
	ariaDescribedBy: undefined,
	ariaLabel: undefined,
	ariaLabelledBy: undefined,
	ariaModal: true,
	attachPositions: [],
	attachTo: null,
	autoFocus: 'first-tabbable',
	backdropClass: '',
	closeOnOutsidePointerEvents: false,
	disableClose: false,
	hasBackdrop: true,
	panelClass: '',
	positionStrategy: null,
	restoreFocus: true,
	role: 'dialog',
	scrollStrategy: null,
};

const BRN_DIALOG_DEFAULT_OPTIONS = new InjectionToken<OreDialogDefaultOptions>('ore-dialog-default-options', {
	providedIn: 'root',
	factory: () => defaultOptions,
});

export function provideOreDialogDefaultOptions(options: Partial<OreDialogDefaultOptions>): ValueProvider {
	return { provide: BRN_DIALOG_DEFAULT_OPTIONS, useValue: { ...defaultOptions, ...options } };
}

export function injectOreDialogDefaultOptions(): OreDialogDefaultOptions {
	return inject(BRN_DIALOG_DEFAULT_OPTIONS, { optional: true }) ?? defaultOptions;
}
