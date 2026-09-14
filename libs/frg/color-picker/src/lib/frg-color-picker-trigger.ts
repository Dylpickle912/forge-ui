import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { OreColorPickerTrigger } from '@forge-ui/ore/color-picker';
import { frg } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

/** Styled trigger: a swatch of the current colour plus its hex, opening the picker panel. */
@Component({
	selector: 'frg-color-picker-trigger',
	imports: [OreColorPickerTrigger],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<button
			oreColorPickerTrigger
			#trigger="oreColorPickerTrigger"
			[class]="_computedClass()"
			data-slot="color-picker-trigger"
		>
			<span class="forge-color-picker-swatch size-4 shrink-0 rounded-sm border border-black/10" [style.background]="trigger.color()"></span>
			@if (showValue()) {
				<span class="font-mono text-sm tabular-nums">{{ trigger.color() }}</span>
			}
		</button>
	`,
})
export class FrgColorPickerTrigger {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	public readonly showValue = input(true);

	protected readonly _computedClass = computed(() =>
		frg(
			'forge-color-picker-trigger inline-flex h-9 items-center gap-2 rounded-md border border-input bg-transparent px-3 outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50',
			this.userClass(),
		),
	);
}
