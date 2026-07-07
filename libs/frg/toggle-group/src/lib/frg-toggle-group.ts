import { NumberInput } from '@angular/cdk/coercion';
import { Directive, input, numberAttribute } from '@angular/core';
import { OreToggleGroup } from '@forge-ui/ore/toggle-group';
import { ToggleVariants } from '@forge-ui/frg/toggle';
import { classes } from '@forge-ui/frg/utils';
import { provideFrgToggleGroup } from './frg-toggle-group.token';

@Directive({
	selector: '[frgToggleGroup],frg-toggle-group',
	providers: [provideFrgToggleGroup(FrgToggleGroup)],
	hostDirectives: [
		{
			directive: OreToggleGroup,
			inputs: ['type', 'value', 'nullable', 'disabled'],
			outputs: ['valueChange'],
		},
	],
	host: {
		'data-slot': 'toggle-group',
		'[attr.data-variant]': 'variant()',
		'[attr.data-size]': 'size()',
		'[attr.data-spacing]': 'spacing()',
		'[attr.data-orientation]': 'orientation()',
		'[style.--gap]': 'spacing()',
	},
})
export class FrgToggleGroup {
	public readonly variant = input<ToggleVariants['variant']>('default');
	public readonly size = input<ToggleVariants['size']>('default');
	public readonly spacing = input<number, NumberInput>(0, { transform: numberAttribute });
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

	constructor() {
		classes(
			() =>
				'forge-toggle-group group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-vertical:flex-col data-vertical:items-stretch',
		);
	}
}
