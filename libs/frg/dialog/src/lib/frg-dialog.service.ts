import type { ComponentType } from '@angular/cdk/portal';
import { inject, Injectable, type TemplateRef } from '@angular/core';
import { type OreDialogOptions, OreDialogService, cssClassesToArray } from '@forge-ui/ore/dialog';
import { FrgDialogContent } from './frg-dialog-content';
import { frgDialogOverlayClass } from './frg-dialog-overlay';

export type FrgDialogOptions<DialogContext = unknown> = OreDialogOptions & {
	contentClass?: string;
	showCloseButton?: boolean;
	context?: DialogContext;
};

@Injectable({
	providedIn: 'root',
})
export class FrgDialogService {
	private readonly _oreDialogService = inject(OreDialogService);

	public open(component: ComponentType<unknown> | TemplateRef<unknown>, options?: Partial<FrgDialogOptions>) {
		const mergedOptions = {
			...(options ?? {}),
			backdropClass: cssClassesToArray(`${frgDialogOverlayClass} ${options?.backdropClass ?? ''}`),
			context: {
				...(options?.context && typeof options.context === 'object' ? options.context : {}),
				$component: component,
				$dynamicComponentClass: options?.contentClass,
				$showCloseButton: options?.showCloseButton,
			},
		};

		return this._oreDialogService.open(FrgDialogContent, undefined, mergedOptions.context, mergedOptions);
	}
}
