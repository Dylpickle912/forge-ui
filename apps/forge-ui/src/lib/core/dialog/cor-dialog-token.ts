import { CorDialogOptions } from './interfaces/cor-dialog-options';
import { inject, InjectionToken, ValueProvider } from '@angular/core';

export interface CorDialogDefaultOptions {
	attachPositions: CorDialogOptions['attachPositions'];
	autoFocus: CorDialogOptions['autoFocus'];
	closeDelay: number;
	closeOnBackdropClick: boolean;
	closeOnOutsidePointerEvents: boolean;
	disableClose: boolean;
	hasBackdrop: boolean;
	positionStrategy: CorDialogOptions['positionStrategy'];
	restoreFocus: CorDialogOptions['restoreFocus'];
	role: CorDialogOptions['role'];
	scrollStrategy: CorDialogOptions['scrollStrategy'] | 'close' | 'reposition';
}

export const defaultCorDialogOptions: CorDialogDefaultOptions = {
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

const COR_DIALOG_DEFAULT_OPTIONS = new InjectionToken<CorDialogDefaultOptions>('cor-dialog-default-options', {
	providedIn: 'root',
	factory: () => defaultCorDialogOptions,
});

export function provideCorDialogDefaultOptions(options: Partial<CorDialogDefaultOptions>): ValueProvider {
	return {
		provide: COR_DIALOG_DEFAULT_OPTIONS,
		useValue: { ...defaultCorDialogOptions, ...options }
	};
}

export function injectCorDialogDefaultOptions(): CorDialogDefaultOptions {
	return inject(COR_DIALOG_DEFAULT_OPTIONS, { optional: true }) ?? defaultCorDialogOptions;
}
