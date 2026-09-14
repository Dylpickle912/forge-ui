import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import {
	injectOreColorPickerBase,
	OreColorPickerAlpha,
	OreColorPickerArea,
	OreColorPickerHue,
	OreColorPickerInput,
} from '@forge-ui/ore/color-picker';
import { classes } from '@forge-ui/frg/utils';

/** The styled picker panel: saturation/brightness area, hue slider, optional alpha slider, hex input. */
@Component({
	selector: 'frg-color-picker-panel',
	imports: [OreColorPickerArea, OreColorPickerHue, OreColorPickerAlpha, OreColorPickerInput],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { 'data-slot': 'color-picker-panel' },
	template: `
		<!-- Saturation / brightness -->
		<div
			oreColorPickerArea
			#area="oreColorPickerArea"
			class="forge-color-picker-area relative h-40 w-full cursor-crosshair rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
			[style.background-color]="_base.hueColor()"
			style="background-image: linear-gradient(to right, #fff, rgba(255,255,255,0)), linear-gradient(to top, #000, rgba(0,0,0,0));"
		>
			<span
				class="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.35)]"
				[style.left]="area.thumbLeft()"
				[style.top]="area.thumbTop()"
				[style.background]="_base.hex()"
			></span>
		</div>

		<!-- Hue -->
		<div
			oreColorPickerHue
			#hue="oreColorPickerHue"
			class="forge-color-picker-hue relative mt-3 h-3 w-full cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
			style="background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);"
		>
			<span
				class="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.35)]"
				[style.left]="hue.thumbLeft()"
			></span>
		</div>

		<!-- Alpha -->
		@if (showAlpha()) {
			<div
				oreColorPickerAlpha
				#alpha="oreColorPickerAlpha"
				class="forge-color-picker-alpha forge-color-picker-checkerboard relative mt-3 h-3 w-full cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
			>
				<span class="absolute inset-0 rounded-full" [style.background]="alpha.trackGradient()"></span>
				<span
					class="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.35)]"
					[style.left]="alpha.thumbLeft()"
				></span>
			</div>
		}

		<!-- Hex input -->
		<div class="mt-3 flex items-center gap-2">
			<span
				class="forge-color-picker-checkerboard size-8 shrink-0 rounded-md border border-black/10"
			>
				<span class="block size-full rounded-md" [style.background]="_base.hex()"></span>
			</span>
			<input
				oreColorPickerInput
				class="h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 font-mono text-sm uppercase tabular-nums outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
			/>
		</div>
	`,
})
export class FrgColorPickerPanel {
	protected readonly _base = injectOreColorPickerBase();

	public readonly showAlpha = input(true);

	constructor() {
		classes(
			() =>
				'forge-color-picker-panel block w-64 rounded-md border bg-popover p-3 text-popover-foreground shadow-md outline-none',
		);
	}
}
