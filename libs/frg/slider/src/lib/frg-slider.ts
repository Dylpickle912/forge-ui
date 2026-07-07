import { ChangeDetectionStrategy, Component } from '@angular/core';
import { OreSlider, OreSliderImports, injectOreSlider } from '@forge-ui/ore/slider';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-slider, ore-slider [frg]',
	imports: [OreSliderImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [
		{
			directive: OreSlider,
			inputs: [
				'id',
				'value',
				'disabled',
				'min',
				'max',
				'step',
				'minStepsBetweenThumbs',
				'inverted',
				'orientation',
				'showTicks',
				'maxTicks',
				'tickLabelInterval',
				'formatTick',
				'draggableRange',
				'draggableRangeOnly',
				'aria-label',
				'aria-labelledby',
			],
			outputs: ['valueChange'],
		},
	],
	template: `
		<div class="relative flex w-full items-center group-data-vertical:w-auto group-data-vertical:flex-col">
			<div oreSliderTrack class="forge-slider-track relative grow overflow-hidden">
				<div
					class="forge-slider-range absolute select-none data-draggable-range:cursor-move data-horizontal:h-full data-vertical:w-full"
					oreSliderRange
				></div>
			</div>

			@for (i of _slider.thumbIndexes(); track i) {
				<span
					class="forge-slider-thumb absolute block shrink-0 select-none after:absolute after:-inset-2"
					oreSliderThumb
				></span>
			}
		</div>

		@if (_slider.showTicks()) {
			<div
				class="forge-slider-ticks text-muted-foreground mt-3 flex w-full items-start justify-between gap-1 text-xs font-medium group-data-horizontal:group-data-inverted:flex-row-reverse group-data-vertical:ms-3 group-data-vertical:mt-0 group-data-vertical:w-auto group-data-vertical:flex-col-reverse group-data-vertical:group-data-inverted:flex-col"
			>
				<div
					*oreSliderTick="let tick; let formattedTick = formattedTick"
					class="group flex w-0 flex-col items-center justify-center gap-2 group-data-vertical:h-0 group-data-vertical:w-auto group-data-vertical:flex-row"
				>
					<div
						class="bg-muted-foreground/70 h-1 w-px group-data-vertical:h-px group-data-vertical:w-1 group-data-horizontal:group-data-[skip]:h-0.5 group-data-vertical:group-data-[skip]:w-0.5"
					></div>
					<div class="text-center group-data-[skip]:opacity-0">{{ formattedTick }}</div>
				</div>
			</div>
		}
	`,
})
export class FrgSlider {
	protected readonly _slider = injectOreSlider();

	constructor() {
		classes(() => [
			'group flex w-full touch-none flex-col select-none data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-row data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
		]);
	}
}
