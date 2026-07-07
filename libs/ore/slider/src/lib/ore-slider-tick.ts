import {
	DestroyRef,
	Directive,
	effect,
	type EmbeddedViewRef,
	inject,
	Renderer2,
	TemplateRef,
	ViewContainerRef,
} from '@angular/core';
import { injectOreSlider } from './ore-slider.token';

@Directive({
	selector: '[oreSliderTick]',
	host: {
		'data-slot': 'slider-tick',
	},
})
export class OreSliderTick {
	private readonly _slider = injectOreSlider();
	private readonly _templateRef = inject<TemplateRef<OreSliderTickContext>>(TemplateRef);
	private readonly _renderer = inject(Renderer2);
	private readonly _viewContainer = inject(ViewContainerRef);
	private readonly _destroyRef = inject(DestroyRef);
	private _ticks: EmbeddedViewRef<OreSliderTickContext>[] = [];

	constructor() {
		effect(() => {
			const ticks = this._slider.ticks();
			const tickLabelInterval = this._slider.tickLabelInterval();

			// Remove any existing ticks
			this._ticks.forEach((tick) => this._viewContainer.remove(this._viewContainer.indexOf(tick)));

			// Create new ticks
			this._ticks = [];

			ticks.forEach((tick, index) => {
				const view = this._viewContainer.createEmbeddedView(this._templateRef, {
					$implicit: tick,
					index,
					formattedTick: this._slider.formatTick()(tick),
				});

				const tickEl = view.rootNodes[0] as HTMLElement;
				if (tickLabelInterval === 0 || index % tickLabelInterval !== 0) {
					this._renderer.setAttribute(tickEl, 'data-skip', '');
				}

				this._ticks.push(view);
			});
		});

		this._destroyRef.onDestroy(() => {
			this._ticks.forEach((tick) => this._viewContainer.remove(this._viewContainer.indexOf(tick)));
		});
	}
}

export interface OreSliderTickContext {
	$implicit: number;
	index: number;
	formattedTick: string;
}
