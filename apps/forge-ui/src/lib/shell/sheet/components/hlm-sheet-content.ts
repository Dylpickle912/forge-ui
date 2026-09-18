import { cva } from 'class-variance-authority';
import { Component, computed, effect, ElementRef, inject, input, Renderer2, signal, untracked } from '@angular/core';
import { injectExposesStateProvider } from '../../../helpers/exposes-state';
import { injectExposedSideProvider } from '../../../helpers/exposes-side';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const sheetVariants = cva('bg-pulsar-background-color-default fixed z-50 flex flex-col gap-4 shadow-lg', {
	variants: {
		side: {
			top: 'inset-x-0 top-0 h-auto border-b border-b-pulsar-border-color-default',
			bottom: 'inset-x-0 bottom-0 h-auto border-t- border-t-pulsar-border-color-default',
			left: 'inset-y-0 left-0 h-full w-3/4 border-r border-r-pulsar-border-color-default sm:max-w-sm',
			right: 'inset-y-0 right-0 h-full w-3/4 border-l border-l-pulsar-border-color-default sm:max-w-sm',
		}
	},
	defaultVariants: {
		side: 'right'
	}
});

@Component({
	selector: 'hlm-sheet-content',
	host: {
		'[class]': 'computedClass()',
		'[attr.data-state]': 'state()'
	},
	template: '<ng-content />'
})
export class HlmSheetContent {
	private readonly _stateProvider = injectExposesStateProvider({ host: true });
	private readonly _sideProvider = injectExposedSideProvider({ host: true });
	public readonly state = this._stateProvider.state ?? signal('closed');
	private readonly _renderer = inject(Renderer2);
	private readonly _element = inject(ElementRef);

	constructor() {
		effect(() => {
			const state = this.state();
			untracked(() => this._renderer.setAttribute(this._element.nativeElement, 'data-state', state));
		});
	}

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(sheetVariants({ side: this._sideProvider.side() }), this.userClass()));
}
