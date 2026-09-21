import {
	BrnDialogOptions,
	BrnDialogRef,
	BrnDialogService,
	cssClassesToArray,
	DEFAULT_BRN_DIALOG_OPTIONS
} from '../../../brain';
import { inject, Injectable, InjectionToken, TemplateRef } from '@angular/core';
import { ComponentType } from '@angular/cdk/overlay';
import { hlmDialogOverlayClass } from '../directives/hlm-dialog-overlay';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import { HlmDialogPanel } from '../components/hlm-dialog-panel';

export type HlmDialogOptions<DialogContext = unknown> = BrnDialogOptions & {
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
	private readonly _brnDialogService = inject(BrnDialogService);

	public open<Component = any, Data = any, Return = any>(
		component: ComponentType<Component> | TemplateRef<Component>,
		options?: Partial<HlmDialogOptions<Data>>
	): BrnDialogRef<Component, Return> {
		const existingProviders = options?.providers;
		const providersArray = typeof existingProviders === 'function' ? existingProviders() : (existingProviders ?? []);

		const mergedOptions = {
			...DEFAULT_BRN_DIALOG_OPTIONS,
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
		};

		return this._brnDialogService.open(
			options?.noPanelWrapper ? component : HlmDialogPanel,
			undefined,
			mergedOptions.context,
			mergedOptions,
		);
	}
}
