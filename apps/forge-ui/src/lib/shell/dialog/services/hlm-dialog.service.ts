import {
	CorDialogOptions,
	CorDialogRef,
	CorDialogService,
	cssClassesToArray,
	DEFAULT_COR_DIALOG_OPTIONS
} from '../../../engine';
import { inject, Injectable, InjectionToken, TemplateRef } from '@angular/core';
import { ComponentType } from '@angular/cdk/overlay';
import { hlmDialogOverlayClass } from '../directives/hlm-dialog-overlay';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import { HlmDialogPanel } from '../components/hlm-dialog-panel';

export type HlmDialogOptions<DialogContext = unknown> = CorDialogOptions & {
	contentClass?: string;
	data?: DialogContext;
	noPanelWrapper?: boolean;
};

export const HLM_DIALOG_CONTEXT = new InjectionToken<{
	$component: ComponentType<unknown> | TemplateRef<unknown>;
	$dynamicComponentClass?: string;
	$noPanelWrapper?: boolean;
}>('HLM_DIALOG_CONTEXT');

@Injectable({
	providedIn: 'root'
})
export class HlmDialogService {
	private readonly _corDialogService = inject(CorDialogService);

	public open<Component = any, Data = any, Return = any>(
		component: ComponentType<Component> | TemplateRef<Component>,
		options?: Partial<HlmDialogOptions<Data>>
	): CorDialogRef<Component, Return> {
		const existingProviders = options?.providers;
		const providersArray = typeof existingProviders === 'function' ? existingProviders() : (existingProviders ?? []);

		const mergedOptions = {
			...DEFAULT_COR_DIALOG_OPTIONS,
			...(options ?? {}),
			backdropClass: cssClassesToArray(`${hlmDialogOverlayClass} ${options?.backdropClass ?? ''}`),
			context: {
				$component: component,
				$dynamicComponentClass: options?.contentClass,
			},
			providers: [
				...providersArray,
				{
					provide: DIALOG_DATA,
					useValue: options?.data,
				},
				{
					provide: HLM_DIALOG_CONTEXT,
					useValue: {
						$component: component,
						$dynamicComponentClass: options?.contentClass,
					}
				}
			]
		} as CorDialogOptions;

		return this._corDialogService.open(
			options?.noPanelWrapper ? component : HlmDialogPanel,
			undefined,
			mergedOptions.context,
			mergedOptions,
		);
	}
}
