import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { OreAvatar } from '@forge-ui/ore/avatar';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-avatar',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'data-slot': 'avatar',
		'[attr.data-size]': 'size()',
	},
	template: `
		@if (_image()?.canShow()) {
			<ng-content select="[frgAvatarImage],[oreAvatarImage]" />
		} @else {
			<ng-content select="[frgAvatarFallback],[oreAvatarFallback]" />
		}
		<ng-content />
	`,
})
export class FrgAvatar extends OreAvatar {
	public readonly size = input<'default' | 'sm' | 'lg'>('default');

	constructor() {
		super();
		classes(
			() =>
				'forge-avatar group/avatar after:border-border relative flex shrink-0 select-none after:absolute after:inset-0 after:border after:mix-blend-darken dark:after:mix-blend-lighten',
		);
	}
}
