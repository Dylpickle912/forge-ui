import { type BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FrgSkeletonImports } from '@forge-ui/frg/skeleton';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-sidebar-menu-skeleton,div[frgSidebarMenuSkeleton]',
	imports: [FrgSkeletonImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'data-slot': 'sidebar-menu-skeleton',
		'data-sidebar': 'menu-skeleton',
	},
	template: `
		@if (showIcon()) {
			<frg-skeleton data-sidebar="menu-skeleton-icon" class="forge-sidebar-menu-skeleton-icon" />
		} @else {
			<frg-skeleton
				data-sidebar="menu-skeleton-text"
				class="forge-sidebar-menu-skeleton-text max-w-(--skeleton-width) flex-1"
				[style.--skeleton-width]="_width"
			/>
		}
	`,
})
export class FrgSidebarMenuSkeleton {
	public readonly showIcon = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
	protected readonly _width = `${Math.floor(Math.random() * 40) + 50}%`;

	constructor() {
		classes(() => 'forge-sidebar-menu-skeleton flex items-center');
	}
}
