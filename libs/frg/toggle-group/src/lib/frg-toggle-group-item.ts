import { computed, Directive, input } from '@angular/core';
import { OreToggleGroupItem } from '@forge-ui/ore/toggle-group';
import { toggleVariants, ToggleVariants } from '@forge-ui/frg/toggle';
import { classes } from '@forge-ui/frg/utils';
import { injectFrgToggleGroup } from './frg-toggle-group.token';

@Directive({
	selector: 'button[frgToggleGroupItem]',
	hostDirectives: [
		{
			directive: OreToggleGroupItem,
			inputs: ['id', 'value', 'disabled', 'state', 'aria-label', 'type'],
			outputs: ['stateChange'],
		},
	],
	host: {
		'data-slot': 'toggle-group-item',
		'[attr.data-variant]': '_variant()',
		'[attr.data-size]': '_size()',
		'[attr.data-spacing]': '_toggleGroup.spacing()',
	},
})
export class FrgToggleGroupItem {
	protected readonly _toggleGroup = injectFrgToggleGroup();

	public readonly variant = input<ToggleVariants['variant']>('default');
	public readonly size = input<ToggleVariants['size']>('default');

	protected readonly _variant = computed(() => this._toggleGroup.variant() || this.variant());
	protected readonly _size = computed(() => this._toggleGroup.size() || this.size());

	constructor() {
		classes(() => [
			'forge-toggle-group-item shrink-0 focus:z-10 focus-visible:z-10 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-s-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-s group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t',
			toggleVariants({
				variant: this._variant(),
				size: this._size(),
			}),
		]);
	}
}
