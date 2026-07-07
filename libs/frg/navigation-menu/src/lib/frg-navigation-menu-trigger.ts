import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { OreNavigationMenuTrigger } from '@forge-ui/ore/navigation-menu';
import { classes } from '@forge-ui/frg/utils';

@Component({
	// eslint-disable-next-line @angular-eslint/component-selector
	selector: 'button[frgNavigationMenuTrigger]',
	imports: [NgIcon],
	providers: [provideIcons({ lucideChevronDown })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: OreNavigationMenuTrigger, inputs: ['align'] }],
	host: { 'data-slot': 'navigation-menu-trigger' },
	template: `
		<ng-content />
		<ng-icon name="lucideChevronDown" class="forge-navigation-menu-trigger-icon" />
	`,
})
export class FrgNavigationMenuTrigger {
	constructor() {
		classes(
			() =>
				'forge-navigation-menu-trigger group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center outline-none disabled:pointer-events-none',
		);
	}
}
